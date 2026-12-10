import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(process.argv[2]||'.build-fase-2b');
const at=p=>import(pathToFileURL(path.join(root,p)).href);
const [identity,m,q,l,d,s,storage,validator,drive]=await Promise.all([
'js/config/identity.js','js/data/modules.js','js/data/questions.js','js/data/lessons.js','js/data/diagnostics.js','js/core/state.js','js/core/storage.js','js/core/progress-backup-validator.js','js/core/google-drive-backup.js'].map(at));
assert.equal(identity.APP_ID,'estudo-integrado');
assert.equal(identity.STORAGE_KEY,'estudoIntegrado.v1.state');
assert.equal(identity.THEME_KEY,'estudoIntegrado.ui.theme');
assert.equal(identity.BACKUP_FORMAT,'estudo-integrado-progress-backup');
assert.equal(drive.configured(),false);
assert.equal(m.MODULES.length,27);
assert.deepEqual(m.validateCatalog(),[]);
const ids=new Set(m.MODULES.map(x=>x.id));
assert.equal(new Set(q.QUESTIONS.map(x=>x.id)).size,q.QUESTIONS.length);
for(const question of q.QUESTIONS)assert.ok(ids.has(question.moduleId),question.id);
for(const mod of m.MODULES){
 assert.equal(d.getDiagnosticCards(mod)?.length,mod.subtopics.length,mod.id);
 for(const t of mod.subtopics)assert.ok(l.getLesson(t.id),t.id);
}
const other=['admDir.v1.state','admDir.ui.theme','admDir.v1.state.preRestoreRecovery','ptEstudo.v1.state','matRaclogEstudo.v1.state','infoEstudo.v1.state','dirConstitucional.v1.state'];
const map=new Map(other.map(k=>[k,'intacto:'+k])), touched=[];
const localStorage={getItem(k){touched.push(k);return map.get(k)??null},setItem(k,v){touched.push(k);map.set(k,String(v))},removeItem(k){touched.push(k);map.delete(k)}};
globalThis.window={localStorage};globalThis.localStorage=localStorage;
const state=storage.loadState();assert.equal(state.appId,identity.APP_ID);
state.progress.modules['ADM-01']={started:true};
assert.equal(storage.saveState(state).ok,true);
assert.equal(storage.loadState().progress.modules['ADM-01'].started,true);
for(const k of other)assert.equal(map.get(k),'intacto:'+k);
assert.ok(touched.every(k=>[identity.STORAGE_KEY,identity.RECOVERY_KEY].includes(k)),JSON.stringify(touched));
const envelope={format:identity.BACKUP_FORMAT,backupVersion:1,storageKey:identity.STORAGE_KEY,createdAt:new Date().toISOString(),schemaVersion:identity.STATE_SCHEMA_VERSION,state};
assert.equal(validator.validateProgressBackup(envelope).valid,true);
assert.equal(validator.validateProgressBackup({...envelope,state:{...state,appId:'adm-dir'}}).valid,false);
const html=await fs.readFile(path.join(root,'index.html'),'utf8');
assert.equal((html.match(/class="nav-item" data-nav=/g)||[]).length,11);
const manifest=JSON.parse(await fs.readFile(path.join(root,'docs/manifesto-fase-2b.json'),'utf8'));
for(const f of manifest.files){
 const actual=createHash('sha256').update(await fs.readFile(path.join(root,f.path))).digest('hex');
 assert.equal(actual,f.sha256,f.path);
 if(f.path.startsWith('js/data/')||f.path.startsWith('css/')||f.path.startsWith('assets/')||f.path==='style.css')assert.equal(actual,f.sourceSha256,f.path);
}
console.log(JSON.stringify({modulos:m.MODULES.length,questoes:q.QUESTIONS.length,reais:q.QUESTIONS.filter(x=>x.tipo==='REAL'||x.origem==='REAL').length,aulas:Object.keys(l.LESSONS).length,diagnosticos:Object.values(d.DIAGNOSTICS).flat().length,arquivosVerificados:manifest.files.length,isolamento:'OK',backupLocal:'OK',drive:'desabilitado'},null,2));
