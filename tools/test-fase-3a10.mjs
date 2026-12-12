import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {loadExamBank,auditExamProfiles} from '../js/integrado/exam-profile-coverage.js';
import {isRealQuestion} from '../js/core/pedagogical-contract.js';
import {getGeneralProfiles,proposeAdaptation,buildGenerationPlan,generateGeneralSelection} from '../js/integrado/general-simulation-generator.js';
import {createSession,advanceSession} from '../js/integrado/general-simulation-session.js';
import {correctGeneralSimulation} from '../js/integrado/general-simulation-results.js';
import {PROGRESS_WRITE_LOCK,withProgressWriteLock} from '../js/integrado/progress-write-lock.js';
const BASE='8ce9812354d70863c01b8f74d3cbb208bdb169f9',ORIGINAL='668e0f6eb49acc918510a50d324bf1a28b33ff92';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');git('merge-base','--is-ancestor',ORIGINAL,'HEAD');verifyShell3A();
const expected=["js/integrado/progress-write-lock.js","js/integrado/general-simulation-results.js","js/app.js","js/core/backup-controls.js","js/core/google-drive-backup.js","disciplinas/pt/js/app.js","disciplinas/pt/js/core/backup-controls.js","disciplinas/pt/js/core/google-drive-backup.js","disciplinas/inf/js/app.js","disciplinas/inf/js/core/backup-controls.js","disciplinas/inf/js/core/google-drive-backup.js","disciplinas/const/js/app.js","disciplinas/const/js/core/backup-controls.js","disciplinas/const/js/core/google-drive-backup.js","disciplinas/mat/js/app.js","disciplinas/mat/js/core/backup-controls.js","disciplinas/mat/js/core/google-drive-backup.js","tools/test-fase-3a10.mjs","tools/browser-fase-3a10.mjs","tools/guard-fase-3a.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/fase-3a/ENCERRAMENTO-3A.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),expected.sort());
for(const l of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(l,/^[AM]\t/);
const roots=['js','disciplinas/pt/js','disciplinas/inf/js','disciplinas/const/js','disciplinas/mat/js'];
const protectedPaths=[...roots.map(r=>r+'/data'),'docs/fase-3a/PLANEJAMENTO.md','docs/ampliacao-dificeis-2f/entregas.json','docs/auditoria-pedagogica-2e4/entregas.json'];
for(const p of protectedPaths)assert.equal(git('rev-parse',(p==='docs/fase-3a/PLANEJAMENTO.md'?'c4091c65986cf474722d04d3dbc4cfb5093d5f9a':ORIGINAL)+':'+p),git('rev-parse','HEAD:'+p),p);
for(const p of git('ls-tree','-r','--name-only',ORIGINAL).split('\n').filter(x=>/^(?:disciplinas\/[^/]+\/)?(?:assets|content)\//.test(x)))assert.equal(git('rev-parse',ORIGINAL+':'+p),git('rev-parse','HEAD:'+p),p);
for(const p of git('ls-tree','-r','--name-only',BASE,'tools').split('\n').filter(x=>/\/(?:test|browser)-/.test(x)))assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const bank=await loadExamBank(),assetExists=p=>fs.existsSync(p)&&fs.statSync(p).isFile()&&fs.statSync(p).size>0;
eq(bank.questions.size,5547);eq(bank.modules.size,141);eq([...bank.questions.values()].filter(isRealQuestion).length,1163);
const topics=[...bank.modules.values()].flatMap(m=>m.subtopics.map(t=>t.id));eq(topics.length,761);eq(new Set(topics).size,761);
const coverage=await auditExamProfiles();eq(coverage.perfis.length,4);eq(coverage.perfis.reduce((n,p)=>n+p.total,0),195);
const results=[];
for(const p of getGeneralProfiles()){
 eq(buildGenerationPlan({profileId:p.id,mode:'fiel'}).code,'official-blocked');
 const b=buildGenerationPlan({...proposeAdaptation(p.id),durationMinutes:30});eq(b.ok,true);
 const now=Date.parse('2026-12-12T15:00:00Z'),g=await generateGeneralSelection(b.plan,{accepted:true,approvalKey:b.approvalKey},{bank,assetExists,now:new Date(now),seed:20261212});eq(g.ok,true);
 const sel=g.selection;let session=createSession(sel,now).session;let correct=0,wrong=0,blank=0;
 for(const [i,it] of sel.items.entries()){
  session=advanceSession(session,sel,{type:'move',cursor:i},now+i*1000).session;
  const q=bank.questions.get(it.questionId);
  if(i%3===2){blank++;continue;}
  const choice=i%3===0?q.answer:(q.answer+1)%q.options.length;if(i%3===0)correct++;else wrong++;
  session=advanceSession(session,sel,{type:'answer',id:it.questionId,choice},now+i*1000).session;
 }
 session=advanceSession(session,sel,{type:'finish',confirmed:true},now+60000).session;
 const c=await correctGeneralSimulation(sel,session,{bank,assetExists});eq(c.ok,true);eq(c.result.total.correct,correct);eq(c.result.total.wrong,wrong);eq(c.result.total.blank,blank);eq(c.result.total.rate,100*correct/sel.items.length);
 results.push({profile:p.id,official:p.totalObjetivas,adapted:sel.items.length,correct,wrong,blank});
}
const order=[],tails=new Map();
const locks={request(name,opts,fn){const task=(tails.get(name)??Promise.resolve()).then(fn);tails.set(name,task.catch(()=>{}));return task;}};
let release;const gate=new Promise(r=>release=r);
const one=withProgressWriteLock(async()=>{order.push('individual-start');await gate;order.push('individual-end');return {ok:true}},locks);
const two=locks.request(PROGRESS_WRITE_LOCK,{mode:'exclusive'},()=>{order.push('general');return {ok:true}});
const three=withProgressWriteLock(()=>{order.push('restore');return {ok:true}},locks);
await Promise.resolve();eq(order,['individual-start']);release();await Promise.all([one,two,three]);eq(order,['individual-start','individual-end','general','restore']);
let invoked=false;eq((await withProgressWriteLock(()=>{invoked=true},{})).ok,false);eq(invoked,false);
eq((await withProgressWriteLock(()=>{throw Error('quota')},locks)).ok,false);eq((await withProgressWriteLock(()=>({ok:true}),locks)).ok,true);
for(const root of roots){
 for(const p of ['app.js','core/backup-controls.js','core/google-drive-backup.js']){
  const s=fs.readFileSync(root+'/'+p,'utf8');
  assert.match(s,/import \{withProgressWriteLock\}/);
  assert.match(s,p==='app.js'?/await withProgressWriteLock\(\(\)=>saveState\(state\)\)/:/await withProgressWriteLock\(\(\)=>restoreProgressBackup\(prepared,true\)\)/);
 }
}
const report={phase:'3A.10',assertions:checks,questions:5547,modules:141,subtopics:761,real:1163,authorial:4384,profiles:results,lockOrder:order,protectedPaths:protectedPaths.length,officialGeneration:'blocked'};
fs.writeFileSync('docs/fase-3a/CONSOLIDACAO-3A10.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
