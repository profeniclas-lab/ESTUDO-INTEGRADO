import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {audit} from './audit-content.mjs';
const root=await fs.mkdtemp(path.join(os.tmpdir(),'audit-selftest-'));
const repo=path.join(root,'repo'),out=path.join(root,'out');
const put=async(p,c)=>{const f=path.join(repo,p);await fs.mkdir(path.dirname(f),{recursive:true});await fs.writeFile(f,c);};
const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8'}).trim();
try{
 await put('js/data/modules.js',`export const MODULES=[{id:'MAT-01',area:'MAT',title:'A',subtopics:[{id:'MAT-01-001'}]}];export const ALL_PLANNED_MODULES=MODULES;export const validateCatalog=()=>[];`);
 await put('js/data/questions.js',`const q=(id,tipo,answer=0)=>({id,moduleId:'MAT-01',subtopicId:'MAT-01-001',tipo,answer,options:['A','B'],explanation:'x',optionComments:['x','y']});export const ACTIVE_QUESTIONS=[q('a','REAL'),q('b','AUTORAL'),q('c','REAL',null)];export const ALL_QUESTION_VERSIONS=[...ACTIVE_QUESTIONS,q('old','REAL')];export const STUDY_ONLY_REAL_QUESTIONS=[q('study','REAL',null)];`);
 await put('js/data/lessons.js',`export const LESSONS={'MAT-01-001':{text:'aula'}};`);
 await put('js/data/diagnostics.js',`export const DIAGNOSTICS={'MAT-01':[{subtopicId:'MAT-01-001'}]};export const getDiagnosticCards=m=>DIAGNOSTICS[m.id];`);
 await put('js/features/banco-questoes.js',`import {ACTIVE_QUESTIONS} from '../data/questions.js';function bank(){return ACTIVE_QUESTIONS.filter(q=>Number.isInteger(q.answer));}`);
 git('init','-q');git('add','.');git('-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','-qm','fixture');
 const s={id:'fixture',commit:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}')};
 const r=await audit(repo,s,out,{runTests:false});assert.equal(r.modulosPublicados,1);assert.equal(r.aulas,1);assert.equal(r.cartoesDiagnostico,1);assert.equal(r.ativas.total,3);assert.equal(r.banco.total,2);assert.equal(r.banco.reais,1);assert.equal(r.banco.autorais,1);assert.equal(r.arquivadas.total,1);assert.equal(r.soEstudo.total,1);assert.deepEqual(r.warnings.ativasNaoElegiveisBanco,['c']);assert.equal(git('status','--porcelain'),'');
 await assert.rejects(()=>audit(repo,{...s,commit:'wrong'},out,{runTests:false}),/Referência divergente/);
 assert.equal(JSON.parse(await fs.readFile(path.join(out,'hashes-registros.json'),'utf8')).ativas.length,3);
 console.log('Autoteste OK: contagem, elegibilidade, versões, hash, referência e limpeza.');
}finally{await fs.rm(root,{recursive:true,force:true});}
