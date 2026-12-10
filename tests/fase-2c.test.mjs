import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {DISCIPLINES,getContext,normalizeContext,availableDisciplines} from '../js/config/disciplines.js';
import {CONTEXT_KEY,readContext,saveContext,contextAllowsStudy} from '../js/core/study-context.js';
import {MODULES} from '../js/data/modules.js';
import {QUESTIONS} from '../js/data/questions.js';
assert.equal(DISCIPLINES.length,5);
assert.equal(DISCIPLINES.reduce((s,d)=>s+d.modules,0),141);
assert.deepEqual(availableDisciplines().map(d=>d.id),['adm']);
assert.equal(MODULES.length,27);assert.equal(QUESTIONS.length,1260);
assert.equal(getContext('all').disciplines.length,1);
assert.equal(normalizeContext('__proto__'),'adm');assert.equal(normalizeContext(null),'adm');
const original='estudoIntegrado.v1.state';const data=new Map([[original,'preservado'],['admDir.v1.state','original']]);const touched=[];
const store={getItem(k){touched.push(k);return data.get(k)??null},setItem(k,v){touched.push(k);data.set(k,v)}};
assert.equal(readContext(store),'adm');
for(const id of ['all','adm','pt','mat','inf','const']){assert.equal(saveContext(id,store),id);assert.equal(readContext(store),id)}
for(const id of ['pt','mat','inf','const']){
 for(const route of ['dashboard','modulos','banco-questoes','flashcards','revisao','erros','simulados','jornada','estatisticas'])assert.equal(contextAllowsStudy(id,route),false);
 for(const route of ['configuracoes','sobre'])assert.equal(contextAllowsStudy(id,route),true);
}
assert.equal(contextAllowsStudy('all','simulados'),true);
assert.equal(contextAllowsStudy('adm','modulos'),true);
assert.equal(data.get(original),'preservado');assert.equal(data.get('admDir.v1.state'),'original');assert.ok(touched.every(k=>k===CONTEXT_KEY));
assert.equal(readContext({getItem(){throw Error('bloqueado')}}),'adm');
assert.equal(saveContext('pt',{setItem(){throw Error('bloqueado')}}),'pt');
const manifest=JSON.parse(await fs.readFile(new URL('../docs/manifesto-fase-2b.json',import.meta.url)));
let verified=0;
for(const f of manifest.files.filter(x=>x.path.startsWith('js/data/')||x.path.startsWith('assets/')||x.path.startsWith('css/')||x.path==='style.css')){
 const bytes=await fs.readFile(new URL('../'+f.path,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),f.sha256,f.path);verified++;
}
const html=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');
assert.equal((html.match(/class="nav-item" data-nav=/g)||[]).length,11);
assert.ok(html.includes('id="study-context-control"'));
console.log(JSON.stringify({fase:'2C',disciplinas:5,disponiveis:1,modulosAtivos:27,questoesAtivas:1260,arquivosOriginaisVerificados:verified,contexto:'OK',isolamento:'OK',menu:'OK'},null,2));
