import {isAuthorizedShell3A} from './guard-fase-3a.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {BASE_2F,DOC,load2F,assertPrefix} from './contrato-fase-2f.mjs';
// Hashes of the two narrowly scoped compatibility changes in B.1. A later change
// requires an explicit reviewed infrastructure delivery, not a ledger bypass.
const infra=new Map([
 ['disciplinas/mat/js/core/curriculum-status.js','d17486548a9562ac39690b691d3d79448fdba8f3beed146840756b30b9e258ac'],
 ['disciplinas/mat/js/core/question-context.js','e9998787c1f36bc6cff8380fa6912940a492286ec7c9d0c8b3571e9c5ef5463d']
]);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024,stdio:['ignore','pipe','pipe']});
const changes=(a,b)=>git('diff','--name-only',a,b,'--','js','disciplinas','assets','css','index.html','style.css').trim().split('\n').filter(Boolean);
const sha=process.env.PREVIOUS_SHA;
assert.ok(sha&&/^[a-f0-9]{40}$/.test(sha)&&!/^0+$/.test(sha),'Checkpoint anterior obrigatório');
git('merge-base','--is-ancestor',BASE_2F,'HEAD');git('merge-base','--is-ancestor',sha,'HEAD');git('merge-base','--is-ancestor',BASE_2F,sha);
const exp=await load2F(process.cwd());assert.ok(exp,'Registro 2F ausente');
const old=git('ls-tree','-r','--name-only',sha,'--',DOC).trim();
if(old){
 const prior=JSON.parse(git('show',`${sha}:${DOC}/entregas.json`));assert.equal(prior.base,BASE_2F);assertPrefix(prior.lotes,exp.ledger.lotes,'Entregas DIF anteriores');
 for(const f of ['planejamento.json','diagnostico.json','matriz-estrategias.json','referencias-reais.json','fichas-reais-dificeis.json']){
  const priorText=git('show',`${sha}:${DOC}/${f}`);assert.equal(await fs.readFile(`${DOC}/${f}`,'utf8'),priorText,`Documento congelado alterado: ${f}`);
 }
 const changed=new Set(changes(sha,'HEAD'));
 for(const l of prior.lotes)for(const p of [...l.arquivos,...(l.recursos??[]).map(r=>r.path)])assert.ok(!changed.has(p),'Entrega DIF anterior alterada: '+p);
}else{
 assert.equal(sha,BASE_2F,'Primeira instalação deve partir do AUT-004');assert.equal(exp.ledger.lotes.length,0,'Infraestrutura B.1 deve ser instalada separadamente, sem questões');
}
const oldAut=JSON.parse(git('show',`${sha}:docs/auditoria-pedagogica-2e4/entregas.json`));const nowAut=JSON.parse(await fs.readFile('docs/auditoria-pedagogica-2e4/entregas.json','utf8'));assertPrefix(oldAut.lotes,nowAut.lotes,'Entregas AUT anteriores');
// Congelar os arquivos de referência e as alterações 2E.4 anteriores à fase 2F.
const allowed=p=>isAuthorizedShell3A(p)||/^(?:disciplinas\/(?:pt|inf|const|mat)\/)?js\/data\/(?:questions\.js|editorial\/autorais-2e4\/[\w.-]+\.js)$/.test(p)||exp.files.has(p)||exp.resources.has(p)||infra.has(p);
for(const p of changes(BASE_2F,'HEAD'))assert.ok(allowed(p),'Arquivo protegido alterado: '+p);
for(const [p,hash] of infra)assert.equal(createHash('sha256').update(await fs.readFile(p)).digest('hex'),hash,'Compatibilidade B.1 alterada: '+p);
const paths0=new Set(git('ls-tree','-r','--name-only',BASE_2F,'--','js','disciplinas').split('\n'));
for(const p of [...exp.files,...exp.resources.keys()])assert.ok(!paths0.has(p),'Expansão não pode reutilizar arquivo anterior: '+p);
const previousPaths=new Set(git('ls-tree','-r','--name-only',sha,'--','js','disciplinas').split('\n'));
for(const p of changes(sha,'HEAD'))if(/\/editorial\/autorais-2e4\//.test(p))assert.ok(!previousPaths.has(p),'Camada editorial AUT prévia alterada: '+p);
console.log('Proteção cumulativa 2F: arquivos de origem, planos e entregas AUT/DIF anteriores preservados.');
