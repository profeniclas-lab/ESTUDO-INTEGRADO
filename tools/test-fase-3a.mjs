import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {BASE_3A,SHELL_3A,verifyShell3A,isAuthorizedShell3A} from './guard-fase-3a.mjs';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
git('merge-base','--is-ancestor',BASE_3A,'HEAD');
verifyShell3A();
assert.equal(isAuthorizedShell3A('js/data/questions.js'),false);
assert.equal(isAuthorizedShell3A('disciplinas/mat/js/core/storage.js'),false);
const htmls=Object.keys(SHELL_3A).filter(p=>p.endsWith('.html'));
for(const p of htmls){
 const before=git('show',BASE_3A+':'+p), after=fs.readFileSync(p,'utf8');
 const nav=s=>[...s.matchAll(/data-nav="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(nav(before).length,11,p);assert.deepEqual(nav(after),nav(before),p);
 assert.equal((after.match(/id="globalXpSlot"/g)||[]).length,1,p);
 assert.match(after,/data-theme-toggle[\s\S]*?<\/button>\s*<span class="global-xp-slot"/,p);
 assert.doesNotMatch(after,/id="appVersionBadge"|>Fase 2D<|\d+\s*XP geral/,p);
 assert.match(after,/XP geral <span class="global-xp-value">—<\/span>/,p);
 const scripts=s=>[...s.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g)].map(m=>m[0]);
 assert.deepEqual(scripts(after),scripts(before),p);
}
const allowed=new Set([...Object.keys(SHELL_3A),'tools/guard-fase-3a.mjs','tools/guard-fase-2e4.mjs','tools/guard-fase-2f.mjs','tools/test-fase-3a.mjs','tools/browser-fase-3a.mjs','.github/workflows/validar-fase-2e4-1-branch.yml','docs/fase-3a/PLANEJAMENTO.md','docs/fase-3a/AUDITORIA-3A1-3A2.md']);
const diff=git('diff','--name-only',BASE_3A,'HEAD').split('\n').filter(Boolean);
const status=git('diff','--name-status',BASE_3A,'HEAD').split('\n').filter(Boolean);
for(const row of status)assert.match(row,/^[AM]\t/,'Exclusão/renomeação não autorizada: '+row);
for(const p of diff)assert.ok(allowed.has(p),'Alteração fora do escopo 3A.1/3A.2: '+p);
assert.deepEqual([...diff].sort(),[...allowed].sort());
console.log(JSON.stringify({fase:'3A.1/3A.2',base:BASE_3A,alteracoes:diff,conteudoPedagogicoAlterado:0,motoresAlterados:0,menusPreservadosPorShell:11,shells:htmls.length,xp:'reserva sem valor numérico',nota:'Validação de escopo desta entrega. Em fases posteriores versionar contrato próprio sem remover testes históricos.'},null,2));
