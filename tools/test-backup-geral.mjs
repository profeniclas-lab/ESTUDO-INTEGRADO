import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {PROGRESS_SOURCES} from '../js/integrado/global-progress.js';
import {GLOBAL_GOAL_KEY} from '../js/integrado/global-journey.js';
import {CONTEXT_KEY} from '../js/core/study-context.js';
import {loadExamBank} from '../js/integrado/exam-profile-coverage.js';
import {getGeneralProfiles,proposeAdaptation,buildGenerationPlan,generateGeneralSelection,SELECTION_PREFIX} from '../js/integrado/general-simulation-generator.js';
import {createSession,advanceSession,SESSION_PREFIX} from '../js/integrado/general-simulation-session.js';
import {capture,snapshot,readBackup,makeBackup,restore,FIXED_KEYS,THEME_KEY} from '../js/integrado/general-backup.js';
import * as drive from '../js/integrado/general-drive.js';
const BASE='19f7844edb2f560a611e96cbabced348869dbca5',git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
verifyShell3A();git('merge-base','--is-ancestor',BASE,'HEAD');
for(const p of ['js/data','js/core','js/features','disciplinas','docs/auditoria-pedagogica-2e4','docs/ampliacao-dificeis-2f','index.html','js/integrado/general-simulation-generator.js','js/integrado/general-simulation-session.js','js/integrado/general-simulation-results.js','js/integrado/progress-write-lock.js'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
const allowed=['js/integrado/general-backup.js','js/integrado/general-drive.js','js/integrado/general-backup-page.js','backup-geral.html','jornada-geral.html','tools/guard-fase-3a.mjs','tools/test-backup-geral.mjs','.github/workflows/validar-fase-2e4-1-branch.yml','docs/fase-3a/BACKUP-GERAL.md'];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),allowed.sort());
const factories=await Promise.all([import('../js/core/state.js'),import('../disciplinas/pt/js/core/state.js'),import('../disciplinas/inf/js/core/state.js'),import('../disciplinas/const/js/core/state.js'),import('../disciplinas/mat/js/core/state.js')]);
class Storage{constructor(values=[]){this.map=new Map(values);this.failKey=null;}get length(){return this.map.size;}key(i){return [...this.map.keys()][i]??null;}getItem(k){return this.map.get(k)??null;}setItem(k,v){if(k===this.failKey){this.failKey=null;throw Error('quota simulada');}this.map.set(k,String(v));}removeItem(k){this.map.delete(k);}}
const order=[],locks={request:async(name,options,fn)=>{assert.equal(options.mode,'exclusive');order.push(name);return fn();}};
const original=new Storage([['outro-aplicativo.state','sentinela'],['estudoIntegrado.v1.state.preRestoreRecovery','recuperação existente']]);
for(const [i,s] of PROGRESS_SOURCES.entries())original.setItem(s.key,JSON.stringify(factories[i].createInitialState()));
original.setItem(THEME_KEY,'dark');original.setItem(CONTEXT_KEY,'pt');original.setItem(GLOBAL_GOAL_KEY,JSON.stringify({version:1,goal:4,history:[]}));
const clean=await snapshot(original,{locks});assert.equal(clean.summary.disciplines,5);assert.equal(clean.summary.sessions,0);assert.equal((await readBackup(clean.raw)).raw,clean.raw);
assert.deepEqual(order.slice(0,2),['estudoIntegrado.generalSimulation.integration.v1','estudoIntegrado.generalSimulation.session.v1']);
const tamper=JSON.parse(clean.raw);tamper.entries[0][1]='adulterado';await assert.rejects(()=>readBackup(JSON.stringify(tamper)),/SHA-256/);
await assert.rejects(()=>makeBackup([...capture(original),['outro-aplicativo.state','x']]),/desconhecido/);
await assert.rejects(()=>makeBackup(capture(original).slice(1)),/incompleto/);
const bank=await loadExamBank(),assetExists=async()=>true;
let fixture=null;
for(const p of getGeneralProfiles()){if(fixture)break;for(const slot of p.questoes){if(slot.aderencia==='lacuna')continue;const b=buildGenerationPlan({...proposeAdaptation(p.id),numbers:[slot.numero],origin:'autoral',durationMinutes:20});if(!b.ok)continue;const g=await generateGeneralSelection(b.plan,{accepted:true,approvalKey:b.approvalKey},{bank,assetExists,seed:42,now:new Date('2026-12-12T15:00:00Z')});if(g.ok){fixture=g.selection;break;}}}
assert.ok(fixture,'Seleção de simulado para teste');
let session=createSession(fixture,Date.parse(fixture.createdAt)).session;session=advanceSession(session,fixture,{type:'answer',id:fixture.items[0].questionId,choice:fixture.items[0].optionOrder[0]},Date.parse(fixture.createdAt)+1000).session;
original.setItem(SELECTION_PREFIX+fixture.id,JSON.stringify(fixture));original.setItem(SESSION_PREFIX+fixture.id,JSON.stringify(session));
const withSession=await snapshot(original,{locks,bank,assetExists});assert.equal(withSession.summary.sessions,1);assert.equal(withSession.summary.selections,1);
const target=new Storage([['outro-aplicativo.state','intacto']]);const targetBefore=await snapshot(target,{locks});await restore(target,withSession.raw,targetBefore.raw,{locks,bank,assetExists});
assert.deepEqual(capture(target),withSession.payload.entries);assert.equal(target.getItem('outro-aplicativo.state'),'intacto');
const prior=await snapshot(target,{locks,bank,assetExists});target.setItem(THEME_KEY,'light');await assert.rejects(()=>restore(target,clean.raw,prior.raw,{locks,bank,assetExists}),/mudou/);
const changed=await snapshot(target,{locks,bank,assetExists});target.failKey=THEME_KEY;await assert.rejects(()=>restore(target,clean.raw,changed.raw,{locks,bank,assetExists}),/estado anterior recuperado/);assert.deepEqual(capture(target),changed.payload.entries);
await restore(target,clean.raw,changed.raw,{locks,bank,assetExists});assert.deepEqual(capture(target),clean.payload.entries);assert.equal(target.getItem(SESSION_PREFIX+fixture.id),null);
assert.equal(original.getItem('estudoIntegrado.v1.state.preRestoreRecovery'),'recuperação existente');
const bad=new Storage(capture(original));bad.setItem(PROGRESS_SOURCES[0].key,'{invalido');await assert.rejects(()=>snapshot(bad,{locks,bank,assetExists}),/incompatível/);
await assert.rejects(()=>snapshot(original,{locks:{}}),/Web Locks/);
// Transporte Drive simulado: OAuth, pasta exclusiva, criação de arquivos versionados,
// download, verificação e rejeição de arquivo externo. Nenhuma conta real é acessada.
globalThis.window={google:{accounts:{oauth2:{hasGrantedAllScopes:()=>true,initTokenClient:o=>({requestAccessToken:()=>o.callback({access_token:'fixture',expires_in:3600})})}}}};
const files=[],contents=new Map();let serial=0;
globalThis.fetch=async(url,opt={})=>{const u=new URL(url),method=opt.method||'GET';assert.equal(opt.headers.Authorization,'Bearer fixture');assert.ok(['GET','POST'].includes(method),'Nunca atualizar ou excluir');const json=x=>new Response(JSON.stringify(x),{headers:{'Content-Type':'application/json'}});
 if(u.searchParams.has('q')){const q=u.searchParams.get('q');return json({files:files.filter(x=>q.includes("mimeType='application/vnd.google-apps.folder'")?x.mimeType==='application/vnd.google-apps.folder':x.mimeType==='application/json')});}
 if(method==='POST'&&u.pathname.includes('/upload/')){const raw=await opt.body.text(),parts=raw.split('\r\n\r\n');const meta=JSON.parse(parts[1].split('\r\n--')[0]),body=parts[2].split('\r\n--')[0];const item={...meta,id:'fixture-'+(++serial),createdTime:new Date().toISOString(),size:String(body.length)};files.push(item);contents.set(item.id,body);return json(item);}
 if(method==='POST'){const item={...JSON.parse(opt.body),id:'fixture-'+(++serial)};files.push(item);return json(item);}
 const id=u.pathname.split('/').at(-1),item=files.find(f=>f.id===id);if(!item)return new Response('{}',{status:404});
 return u.searchParams.get('alt')==='media'?new Response(contents.get(id)):json(item);
};
await drive.connect();assert.equal(drive.connected(),true);const a=await drive.saveBackup(clean.raw),b=await drive.saveBackup(clean.raw);assert.notEqual(a.id,b.id);assert.equal((await drive.backups()).length,2);assert.equal((await drive.downloadBackup(a.id)).raw,clean.raw);
files.push({id:'externo',name:'externo.json',mimeType:'application/json',appProperties:{appId:'outro'}});await assert.rejects(()=>drive.downloadBackup('externo'),/não pertence/);drive.disconnect();assert.equal(drive.connected(),false);
console.log(JSON.stringify({status:'ok',disciplinas:5,roundtrip:true,session:true,integridade:true,concorrencia:true,reversao:true,driveSimulado:true,versoes:2,contaReal:false},null,2));
