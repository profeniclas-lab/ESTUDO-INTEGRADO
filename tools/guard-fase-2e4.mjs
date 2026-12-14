import {isAuthorizedShell3A} from './guard-fase-3a.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import {load2F,isAuthorizedPath} from './contrato-fase-2f.mjs';
import {BASE} from './audit-fase-2e4.mjs';
// Protege arquivos de origem e todas as camadas anteriores. Apenas agregadores
// e novas camadas autorais podem ser alterados no código de dados.
const paths=execFileSync('git',['diff','--name-only',BASE,'--','js','disciplinas'],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
const exp=await load2F(process.cwd());
for(const p of paths)assert.ok(isAuthorizedShell3A(p)||isAuthorizedPath(p,exp)||/^(?:disciplinas\/(?:pt|inf|const|mat)\/)?js\/data\/(?:questions\.js|editorial\/autorais-2e4\/[\w.-]+\.js)$/.test(p),'Arquivo protegido alterado: '+p);
const prior=process.env.PREVIOUS_SHA;
assert.ok(prior&&/^[a-f0-9]{40}$/.test(prior)&&!/^0+$/.test(prior),'Informe PREVIOUS_SHA com o checkpoint validado');
if(prior&&/^[a-f0-9]{40}$/.test(prior)&&!/^0+$/.test(prior)){
 try{
  const old=JSON.parse(execFileSync('git',['show',prior+':docs/auditoria-pedagogica-2e4/entregas.json'],{encoding:'utf8',maxBuffer:32*1024*1024,stdio:['ignore','pipe','ignore']}));
  const now=JSON.parse(await fs.readFile('docs/auditoria-pedagogica-2e4/entregas.json','utf8'));
  assert.deepEqual(now.lotes.slice(0,old.lotes.length),old.lotes,'Entregas anteriores não podem ser reescritas');
 }catch(e){throw new Error('Não foi possível confirmar o ledger anterior: '+e.message,{cause:e});}
}
console.log('Arquivos de origem e camadas anteriores protegidos.');
