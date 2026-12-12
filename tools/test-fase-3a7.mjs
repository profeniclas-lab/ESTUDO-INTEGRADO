import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {loadExamBank} from '../js/integrado/exam-profile-coverage.js';
import {isRealQuestion} from '../js/core/pedagogical-contract.js';
import {getGeneralProfiles,proposeAdaptation,buildGenerationPlan,preflightGeneralSimulation,generateGeneralSelection,validateGeneralSelection,saveGeneralSelection,readGeneralSelection,questionDependencies,SELECTION_PREFIX} from '../js/integrado/general-simulation-generator.js';
const BASE='3e44232b5c838179ff9f80bbdcd68a8dedc261cc',git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const expected=["js/integrado/general-simulation-generator.js","tools/guard-fase-3a.mjs","tools/test-fase-3a7.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/fase-3a/AUDITORIA-3A7.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),expected.sort());
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
for(const p of ['js/data','disciplinas','index.html','jornada-geral.html','estatisticas-gerais.html','js/integrado/exam-profiles.js','js/integrado/exam-profile-coverage.js','js/integrado/global-progress.js','js/integrado/global-journey.js','js/integrado/global-statistics.js','tools/test-fase-3a6.mjs','tools/test-fase-3a5.mjs','docs/fase-3a/PLANEJAMENTO.md','docs/ampliacao-dificeis-2f/entregas.json','docs/auditoria-pedagogica-2e4/entregas.json'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const bank=await loadExamBank();
eq(bank.questions.size,5547);eq(bank.modules.size,141);eq([...bank.questions.values()].filter(isRealQuestion).length,1163);
const profiles=getGeneralProfiles();eq(profiles.length,4);
const assetExists=p=>fs.existsSync(p)&&fs.statSync(p).isFile()&&fs.statSync(p).size>0;
const opts={bank,assetExists};
const report=[];
const expectedCounts=[26,27,37,34];
for(let i=0;i<profiles.length;i++){
 const p=profiles[i],request=proposeAdaptation(p.id);
 eq(buildGenerationPlan({profileId:p.id,mode:'fiel'}).code,'official-blocked');
 eq(request.numbers.length,expectedCounts[i]);eq(buildGenerationPlan(request).code,'invalid-adaptation');
 request.durationMinutes=p.tempo;
 const built=buildGenerationPlan(request);eq(built.ok,true);
 const {plan,approvalKey}=built;eq(plan.objectiveCount,expectedCounts[i]);eq(plan.omitted.length,p.totalObjetivas-expectedCounts[i]);eq(plan.quotas.reduce((n,q)=>n+q.count,0),plan.objectiveCount);
 eq(plan.officialScoring,false);eq(plan.officialRules.weights,null);
 eq((await generateGeneralSelection(plan,null,opts)).code,'explicit-approval-required');
 eq((await generateGeneralSelection({...plan,objectiveCount:999},{accepted:true,approvalKey},opts)).code,'invalid-plan');
 const missing=p.questoes.find(q=>q.aderencia==='lacuna');
 eq(buildGenerationPlan({...request,numbers:[missing.numero]}).code,'uncovered-slot');
 const partial=p.questoes.find(q=>q.aderencia==='parcial');
 const part=buildGenerationPlan({...request,numbers:[partial.numero],origin:'real'});eq(part.plan.slots[0].coverage,'parcial');
 const check=await preflightGeneralSimulation(plan,opts);
 let active=built,assessment=check;
 // If full thematic proposal is insufficient, report it and use an explicit
 // test-only two-slot subset with eligible mixed sources. Never auto-adapt production.
 if(!check.ok){
  let found=false;
  const nums=request.numbers;
  for(let k=1;k<nums.length&&!found;k++){
   const alt=buildGenerationPlan({...request,numbers:[nums[0],nums[k]]});
   const a=await preflightGeneralSimulation(alt.plan,opts);
   if(a.ok){active=alt;assessment=a;found=true;}
  }
  assert.ok(found,'Nenhum subconjunto misto de teste '+p.id);
 }
 const auth={accepted:true,approvalKey:active.approvalKey};
 const generated=await generateGeneralSelection(active.plan,auth,{...opts,seed:20261212});
 eq(generated.ok,true);
 const sel=generated.selection;eq(sel.items.length,active.plan.objectiveCount);eq(new Set(sel.items.map(x=>x.questionId)).size,sel.items.length);eq(new Set(sel.items.map(x=>x.origin)).size,2);
 for(const [j,it] of sel.items.entries()){
  const q=bank.questions.get(it.questionId),s=active.plan.slots[j];
  eq(q.moduleId,s.moduleId);eq(it.referenceNumber,s.number);eq(it.block,s.block);eq(q.options.length,p.alternativas);eq(it.optionOrder,q.options.map((_,k)=>k));eq(it.origin,isRealQuestion(q)?'real':'autoral');assert.match(it.contentDigest,/^[a-f0-9]{64}$/);
  for(const path of it.assetPaths)assert.ok(assetExists(path),path);
 }
 eq((await validateGeneralSelection(sel,opts)).ok,true);
 const replay=await generateGeneralSelection(active.plan,auth,{...opts,seed:20261212});
 eq(replay.selection.items,sel.items);
 const alternative=await generateGeneralSelection(active.plan,auth,{...opts,seed:20261213});
 assert.notDeepEqual(alternative.selection.items,sel.items,'sementes distintas '+p.id);
 eq(active.plan.essay,p.redacao?'separada':'nao_aplicavel');eq(active.plan.essayReference?.modulo??null,p.redacao?'POR-24':null);
 report.push({profile:p.id,official:p.totalObjetivas,proposed:plan.objectiveCount,preflight:check.ok?'OK':check.code,missing:check.missing??[],capacity:check.capacity,rejected:check.rejected,tested:sel.items.length,real:sel.items.filter(x=>x.origin==='real').length,autoral:sel.items.filter(x=>x.origin==='autoral').length,essay:active.plan.essay});
}
const p=profiles[1],req={profileId:p.id,mode:'adaptado',numbers:[1,2],origin:'mista',durationMinutes:30,essay:'nao_aplicavel'},v=buildGenerationPlan(req);eq(v.ok,true);eq(v.plan.slots.map(s=>s.moduleId),['POR-01','POR-01']);
const q=(id,real=false,stem=id,extra={})=>({id,moduleId:'POR-01',subtopicId:'POR-01-001',type:'classica',stem,options:['A','B','C','D'],answer:0,...(real?{tipo:'REAL'}:{tipo:'AUTORAL'}),...extra});
const mock=qs=>({modules:new Map([['POR-01',{}]]),questions:new Map(qs.map(x=>[x.id,x]))});
const qs=[q('r1',true),q('r2',true),q('a1'),q('a2'),q('a3'),q('a4')],fake=mock(qs),cfg={bank:fake,assetExists:()=>true},auth={accepted:true,approvalKey:v.approvalKey};
const g=await generateGeneralSelection(v.plan,auth,{...cfg,seed:1});eq(g.ok,true);eq(new Set(g.selection.items.map(i=>i.origin)).size,2);
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true,'igual'),q('a1',false,'igual')])})).code,'insufficient');
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true),q('r2',true)])})).code,'insufficient-distinct-or-origin');
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true),q('a1',false,'x',{options:['A','B','C']})])})).code,'insufficient');
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true),q('a1',false,'x',{type:'ce'})])})).code,'insufficient');
eq(questionDependencies(q('bad',false,'x',{textoBaseId:'missing'})).ok,false);
eq(questionDependencies(q('bad',false,'x',{imagemQuestao:'../escape.png',imagemObrigatoria:true})).ok,false);
const pic=q('a-img',false,'imagem',{imagemQuestao:'assets/questoes-reais/test.png',imagemObrigatoria:true});
eq(questionDependencies(pic).images[0].path,'disciplinas/pt/assets/questoes-reais/test.png');
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true),pic]),assetExists:()=>false})).code,'insufficient');
eq((await preflightGeneralSimulation(v.plan,{bank:mock([q('r1',true),pic]),assetExists:()=>true})).ok,true);
const changed=structuredClone(g.selection);changed.items[0].questionId='fake';eq((await validateGeneralSelection(changed,cfg)).code,'integrity-mismatch');
const drift=mock(qs.map(x=>x.id===g.selection.items[0].questionId?{...x,answer:1}:x));eq((await validateGeneralSelection(g.selection,{bank:drift})).code,'bank-changed');
const map=new Map([['estudoIntegrado.v1.state','original'],['estudoIntegrado.pt.v1.state','original-pt']]),writes=[];
const storage={getItem:k=>map.get(k)??null,setItem(k,x){assert.ok(k.startsWith(SELECTION_PREFIX));writes.push(k);map.set(k,x)},removeItem(){assert.fail('remoção proibida')},clear(){assert.fail('limpeza proibida')}};
eq((await saveGeneralSelection(storage,g.selection,cfg)).ok,true);eq(writes.length,1);eq((await saveGeneralSelection(storage,g.selection,cfg)).existing,true);eq(writes.length,1);
eq((await readGeneralSelection(storage,g.selection.id,cfg)).selection,g.selection);eq(map.get('estudoIntegrado.v1.state'),'original');eq(map.get('estudoIntegrado.pt.v1.state'),'original-pt');
const key=SELECTION_PREFIX+g.selection.id;map.set(key,'{bad');eq((await readGeneralSelection(storage,g.selection.id,cfg)).code,'invalid-selection');eq((await saveGeneralSelection(storage,g.selection,cfg)).code,'storage-conflict');eq(map.get(key),'{bad');
eq((await saveGeneralSelection({getItem(){throw Error('blocked')}},g.selection,cfg)).code,'storage-unavailable');
eq((await saveGeneralSelection({getItem(){return null},setItem(){throw Error('quota')}},g.selection,cfg)).code,'storage-unavailable');
eq((await readGeneralSelection(storage,'../x',cfg)).code,'invalid-id');
const samples=new Set();
for(let seed=0;seed<32;seed++){const x=await generateGeneralSelection(v.plan,auth,{...cfg,seed});assert.ok(x.ok);samples.add(x.selection.items.map(i=>i.questionId).join(','));}
assert.ok(samples.size>=6,'variedade de sorteio');
fs.writeFileSync('docs/fase-3a/GERACAO-PERFIS-3A7.json',JSON.stringify({assertions:checks,bank:5547,modules:141,distinctSamples:samples.size,profiles:report},null,2)+'\n');
console.log(JSON.stringify({fase:'3A.7',assertions:checks,bank:5547,modules:141,distinctSamples:samples.size,profiles:report.map(({capacity,...r})=>r)},null,2));
