import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {createGlobalProgressReader,PROGRESS_SOURCES} from '../js/integrado/global-progress.js';
import {buildGlobalJourney,readGlobalGoal,saveGlobalGoal,calendarMonth,historyPage,GLOBAL_GOAL_KEY} from '../js/integrado/global-journey.js';
import {recordJourneyEvent} from '../js/core/study-journey.js';
const BASE='ebf5416cd911562bf79bfa86e682c34e58ec2f30';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const expected=["index.html","disciplinas/pt/index.html","disciplinas/inf/index.html","disciplinas/const/index.html","disciplinas/mat/index.html","js/integrado/global-xp-header.js","css/shell-fase-3a.css","js/features/study-context-ui.js","jornada-geral.html","css/jornada-geral.css","js/integrado/global-journey.js","js/integrado/global-journey-page.js","tools/guard-fase-3a.mjs","tools/test-fase-3a4.mjs","tools/browser-fase-3a4.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/fase-3a/AUDITORIA-3A4.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),expected.sort());
for(const line of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(line,/^[AM]\t/);
for(const p of ['js/integrado/global-progress.js','tools/test-fase-3a3.mjs','tools/browser-fase-3a3.mjs','tools/browser-xp-fase-3a3.mjs','tools/test-fase-3a.mjs','tools/browser-fase-3a.mjs','docs/fase-3a/PLANEJAMENTO.md','docs/ampliacao-dificeis-2f/entregas.json','docs/auditoria-pedagogica-2e4/entregas.json'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
for(const p of ['index.html','disciplinas/pt/index.html','disciplinas/inf/index.html','disciplinas/const/index.html','disciplinas/mat/index.html']){
 const old=git('show',BASE+':'+p),now=fs.readFileSync(p,'utf8');
 const nav=s=>[...s.matchAll(/data-nav="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(nav(now),nav(old));assert.equal(nav(now).length,11);
 assert.match(now,/<a class="global-xp-slot" id="globalXpSlot" href="(?:\.\.\/\.\.\/)?jornada-geral.html"/);
}
const map=new Map(),writes=[],keys=PROGRESS_SOURCES.map(s=>s.key);
const storage={getItem(k){assert.ok(keys.includes(k)||k===GLOBAL_GOAL_KEY);return map.get(k)??null},setItem(k,v){assert.equal(k,GLOBAL_GOAL_KEY);writes.push(k);map.set(k,v)}};
const read=createGlobalProgressReader(),now=new Date(2026,11,12,12);
let count=0;const eq=(a,b)=>{assert.deepEqual(a,b);count++;};
const model=async()=>buildGlobalJourney(await read(storage),readGlobalGoal(storage),now);
let m=await model();eq(m.summary.totalXP,0);eq(m.summary.activeDays,0);eq(m.summary.level.number,1);eq(m.achievements.filter(a=>a.availability==='earned').length,0);eq(writes.length,0);
const dirs=['../js','../disciplinas/pt/js','../disciplinas/inf/js','../disciplinas/const/js','../disciplinas/mat/js'];
for(let i=0;i<dirs.length;i++){
 const {createInitialState}=await import(dirs[i]+'/core/state.js'),state=createInitialState();
 for(let d=10;d<=12;d++)assert.ok(recordJourneyEvent(state,{type:'simulado',itemId:'SIM-'+d},new Date(2026,11,d,12)));
 map.set(keys[i],JSON.stringify(state));
}
const before=keys.map(k=>map.get(k));
m=await model();eq(m.summary.totalXP,450);eq(m.summary.level.name,'Explorador');eq(m.summary.activeDays,3);eq(m.summary.streak,3);eq(m.summary.bestStreak,3);eq(m.summary.events.length,15);eq(m.summary.weekDone,3);eq(new Set(m.summary.events.map(e=>e.id)).size,15);eq(m.achievements.filter(a=>a.id==='journey-200'&&a.availability==='earned').length,1);
eq(calendarMonth(m.summary,2026,11).days.length,31);eq(calendarMonth(m.summary,2026,11).days.filter(d=>d.active).length,3);eq(calendarMonth(m.summary,2024,1).days.length,29);
eq(historyPage(m.summary.events,'all',12).items.length,12);eq(historyPage(m.summary.events,'pt',12).total,3);eq(historyPage(m.summary.events,'all',24).items.length,15);
eq(saveGlobalGoal(storage,3,now).ok,true);m=await model();eq(m.summary.goal,3);eq(m.summary.weekDone,3);eq(m.summary.completedWeeks.length,1);eq(readGlobalGoal(storage).settings.history.length,1);
eq(saveGlobalGoal(storage,5,new Date(2026,11,14,12)).ok,true);eq(readGlobalGoal(storage).settings.history.length,2);eq(keys.map(k=>map.get(k)),before);eq(writes.length,2);
const good=map.get(GLOBAL_GOAL_KEY);map.set(GLOBAL_GOAL_KEY,'bad-json');eq(readGlobalGoal(storage).ok,false);eq(saveGlobalGoal(storage,7,now).ok,false);eq(map.get(GLOBAL_GOAL_KEY),'bad-json');map.set(GLOBAL_GOAL_KEY,good);
map.set(keys[1],'bad-json');m=await model();eq(m.snapshot.status,'partial');eq(m.summary.totalXP,360);eq(m.achievements.find(a=>a.id==='journey-200').availability,'earned');eq(m.achievements.find(a=>a.id==='study-days-10').availability,'unknown');eq(map.get(keys[1]),'bad-json');
const unavailable=await buildGlobalJourney(await read({getItem(){throw Error('blocked')}}),readGlobalGoal(null),now);eq(unavailable.snapshot.status,'unavailable');eq(unavailable.achievements.every(a=>a.availability==='unknown'),true);
console.log(JSON.stringify({fase:'3A.4',assertions:count,disciplinas:5,questoesAlteradas:0,metas:'chave separada',historico:'preservado'},null,2));
