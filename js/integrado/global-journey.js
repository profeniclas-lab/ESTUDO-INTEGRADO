/** 3A.4 — projeção da jornada a partir de snapshots validados 3A.3. */
import {journeySummary,journeyAchievements,JOURNEY_GOALS,dateFromKey,mondayKey,localDateKey} from '../core/study-journey.js';
export const GLOBAL_GOAL_KEY='estudoIntegrado.ui.globalJourneyGoal.v1';
const defaults=()=>({version:1,goal:4,history:[]});
const valid=g=>JOURNEY_GOALS.includes(g);
export function readGlobalGoal(storage){
 try{
  const raw=storage.getItem(GLOBAL_GOAL_KEY);
  if(raw===null)return {ok:true,settings:defaults()};
  const x=JSON.parse(raw);
  if(!x||x.version!==1||!valid(x.goal)||!Array.isArray(x.history)||!x.history.every((h,i)=>h&&dateFromKey(h.week)&&mondayKey(h.week)===h.week&&valid(h.goal)&&typeof h.updatedAt==='string'&&Number.isFinite(Date.parse(h.updatedAt))&&(i===0||x.history[i-1].week<h.week))||(!x.history.length&&x.goal!==4)||(x.history.length&&x.history.at(-1).goal!==x.goal))return {ok:false,settings:defaults(),code:'invalid'};
  return {ok:true,settings:x};
 }catch{return {ok:false,settings:defaults(),code:'unavailable'};}
}
export function saveGlobalGoal(storage,goal,now=new Date()){
 if(!valid(goal)||!localDateKey(now))return {ok:false,code:'invalid'};
 const prior=readGlobalGoal(storage);if(!prior.ok)return prior;
 if(prior.settings.goal===goal)return prior;
 const week=mondayKey(now);
 if(prior.settings.history.some(x=>x.week>week))return {ok:false,code:'future-history'};
 const settings={version:1,goal,history:[...prior.settings.history.filter(x=>x.week!==week),{week,goal,updatedAt:now.toISOString()}].sort((a,b)=>a.week.localeCompare(b.week))};
 try{const raw=JSON.stringify(settings);storage.setItem(GLOBAL_GOAL_KEY,raw);if(storage.getItem(GLOBAL_GOAL_KEY)!==raw)return {ok:false,code:'conflict'};return {ok:true,settings};}catch{return {ok:false,code:'unavailable'};}
}
const roots={
 adm:()=>Promise.all([import('../data/modules.js'),import('../features/module-achievement.js'),import('../core/progress.js')]),
 pt:()=>Promise.all([import('../../disciplinas/pt/js/data/modules.js'),import('../../disciplinas/pt/js/features/module-achievement.js'),import('../../disciplinas/pt/js/core/progress.js')]),
 inf:()=>Promise.all([import('../../disciplinas/inf/js/data/modules.js'),import('../../disciplinas/inf/js/features/module-achievement.js'),import('../../disciplinas/inf/js/core/progress.js')]),
 const:()=>Promise.all([import('../../disciplinas/const/js/data/modules.js'),import('../../disciplinas/const/js/features/module-achievement.js'),import('../../disciplinas/const/js/core/progress.js')]),
 mat:()=>Promise.all([import('../../disciplinas/mat/js/data/modules.js'),import('../../disciplinas/mat/js/features/module-achievement.js'),import('../../disciplinas/mat/js/core/progress.js')])
};
async function completedModules(row){
 if(!row.available)return {count:0,ok:false};
 if(!row.state)return {count:0,ok:true};
 try{const [{MODULES},{moduleAchievement},{isModuleCompleted}]=await roots[row.id]();return {count:MODULES.filter(m=>isModuleCompleted(moduleAchievement(row.state,m),75)).length,ok:true};}catch{return {count:0,ok:false};}
}
export async function buildGlobalJourney(snapshot,goalResult,now=new Date()){
 const settings=goalResult.settings,events=snapshot.events.map(e=>({...e,id:e.globalId}));
 const lessons=Object.create(null),questionHistory=Object.create(null);
 for(const row of snapshot.disciplines){if(!row.available||!row.state)continue;
  for(const [id,l] of Object.entries(row.state.progress.lessons))if(l?.completed===true)lessons[row.id+':'+id]={completed:true};
  for(const id of Object.keys(row.state.progress.questionHistory))questionHistory[row.id+':'+id]={};
 }
 const synthetic={progress:{journey:{version:1,events,goalHistory:settings.history},lessons,questionHistory},preferences:{journeyWeeklyGoal:settings.goal}};
 const summary=journeySummary(synthetic,now),modules=await Promise.all(snapshot.disciplines.map(completedModules)),count=modules.reduce((a,m)=>a+m.count,0);
 const achievements=journeyAchievements(synthetic,summary,count).map(a=>{
  const known=snapshot.complete&&(a.id!=='module-finished'||modules.every(m=>m.ok))&&(a.id!=='three-weeks'||goalResult.ok);
  return {...a,availability:a.unlocked&&(a.id!=='three-weeks'||goalResult.ok)?'earned':known?'locked':'unknown'};
 });
 return {snapshot,summary,settings,goalAvailable:goalResult.ok,achievements,completedModules:count,modulesComplete:modules.every(m=>m.ok)};
}
export function calendarMonth(summary,year,month){
 const first=new Date(year,month,1,12),last=new Date(year,month+1,0,12).getDate();
 return {offset:(first.getDay()+6)%7,days:Array.from({length:last},(_,i)=>{
  const day=localDateKey(new Date(year,month,i+1,12)),record=summary.days.get(day);
  return {number:i+1,day,record:record??null,active:!!record?.active,future:day>summary.today,today:day===summary.today};
 })};
}
export function historyPage(events,discipline='all',limit=12){
 const filtered=events.filter(e=>discipline==='all'||e.discipline===discipline).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)||a.globalId.localeCompare(b.globalId));
 return {items:filtered.slice(0,limit),total:filtered.length};
}
