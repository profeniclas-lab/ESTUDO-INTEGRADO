import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=process.cwd(),build=path.join(root,'build-fase-2d');
const manifest=JSON.parse(await fs.readFile(path.join(build,'docs/manifesto-fase-2d.json'),'utf8'));
const rows=[];
const at=(dir,p)=>import(pathToFileURL(path.join(dir,p)).href);
const keys=['admDir.v1.state','ptEstudo.v1.state','matRaclogEstudo.v1.state','infoEstudo.v1.state','dirConstitucional.v1.state','estudoIntegrado.v1.state','estudoIntegrado.const.v1.state','estudoIntegrado.pt.v1.state','estudoIntegrado.inf.v1.state','estudoIntegrado.mat.v1.state'];
for(const s of manifest.disciplinas){
 const dir=path.join(build,'disciplinas',s.id),source=path.join(root,'.sources-2d',s.id);
 for(const f of s.files){
  const hash=createHash('sha256').update(await fs.readFile(path.join(dir,f.path))).digest('hex');assert.equal(hash,f.sha256,f.path);
  if(/^(js\/data\/|assets\/|css\/|content\/)|^style\.css$/.test(f.path))assert.equal(hash,f.sourceSha256,f.path);
 }
 const [m,q,l,d,st,storage,v,drive]=await Promise.all(['js/data/modules.js','js/data/questions.js','js/data/lessons.js','js/data/diagnostics.js','js/core/state.js','js/core/storage.js','js/core/progress-backup-validator.js','js/config/google-drive-oauth.js'].map(p=>at(dir,p)));
 const [om,oq,ol,od]=await Promise.all(['modules','questions','lessons','diagnostics'].map(p=>at(source,'js/data/'+p+'.js')));
 const qs=q.ACTIVE_QUESTIONS??q.QUESTIONS,os=oq.ACTIVE_QUESTIONS??oq.QUESTIONS;
 assert.deepEqual(m.MODULES,om.MODULES);assert.deepEqual(qs,os);assert.deepEqual(l.LESSONS,ol.LESSONS);assert.deepEqual(d.DIAGNOSTICS,od.DIAGNOSTICS);
 for(const k of ['ALL_QUESTION_VERSIONS','STUDY_ONLY_REAL_QUESTIONS','ALL_AUTHORIAL_VERSIONS'])assert.deepEqual(q[k],oq[k]);
 assert.equal(m.MODULES.length,s.modules);assert.equal(qs.length,s.questions);assert.equal(qs.filter(x=>x.tipo==='REAL'||x.origem==='REAL').length,s.real);assert.equal(Object.keys(l.LESSONS).length,s.lessons);assert.equal(Object.values(d.DIAGNOSTICS).flat().length,s.lessons);
 assert.equal(new Set(qs.map(x=>x.id)).size,qs.length);assert.deepEqual(m.validateCatalog(),[]);
 const key='estudoIntegrado.'+s.id+'.v1.state';assert.equal(storage.STORAGE_KEY,key);assert.equal(drive.DRIVE_OAUTH_CONFIG.clientId,'');
 const map=new Map(keys.filter(k=>k!==key).map(k=>[k,'sentinela:'+k])),touched=[];
 const localStorage={getItem(k){touched.push(k);return map.get(k)??null},setItem(k,val){touched.push(k);map.set(k,String(val))},removeItem(k){touched.push(k);map.delete(k)}};
 globalThis.window={localStorage};globalThis.localStorage=localStorage;
 const state=storage.loadState();assert.equal(state.appId,'estudo-integrado-'+s.id);
 state.progress.modules[m.MODULES[0].id]={started:true};
 assert.equal(storage.saveState(state).ok,true,s.id+' '+JSON.stringify(storage.saveState(state)));
 assert.equal(storage.loadState().progress.modules[m.MODULES[0].id].started,true);
 for(const k of keys.filter(k=>k!==key))assert.equal(map.get(k),'sentinela:'+k);
 assert.ok(touched.every(k=>k===key||k.startsWith(key+'.')),JSON.stringify(touched));
 const html=await fs.readFile(path.join(dir,'index.html'),'utf8');assert.equal((html.match(/class="nav-item" data-nav=/g)||[]).length,11);
 rows.push({id:s.id,modulos:s.modules,questoes:s.questions,reais:s.real,aulas:s.lessons,diagnosticos:s.lessons,arquivos:s.files.length,identicos:s.files.filter(x=>x.identico).length,arquivadas:s.id==='mat'?q.ALL_QUESTION_VERSIONS.filter(x=>!new Set(qs.map(y=>y.id)).has(x.id)).length:null,soEstudo:q.STUDY_ONLY_REAL_QUESTIONS?.length??null,isolamento:'OK'});
}
console.log(JSON.stringify({fase:'2D',disciplinas:rows,totais:{modulos:141,questoes:4560,reais:1163,autorais:3397,aulas:761,diagnosticos:761}},null,2));
