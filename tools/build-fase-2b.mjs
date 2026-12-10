import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const root=path.resolve(process.argv[2]||'.source-adm');
const out=path.resolve(process.argv[3]||'.build-fase-2b');
const config=JSON.parse(await fs.readFile(new URL('../docs/fontes-fase-2a.json',import.meta.url),'utf8'));
const source=config.repositorios.find(x=>x.id==='adm-dir');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'),source.commit);
assert.equal(git('rev-parse','HEAD^{tree}'),source.tree);
assert.equal(git('status','--porcelain'),'');
assert.notEqual(root,out);
await fs.mkdir(out,{recursive:false});
const sha=b=>createHash('sha256').update(b).digest('hex');
async function walk(dir,prefix=''){
  const result=[];
  for(const item of await fs.readdir(dir,{withFileTypes:true})){
    const rel=prefix+item.name;
    if(item.isDirectory())result.push(...await walk(path.join(dir,item.name),rel+'/'));
    else if(item.isFile())result.push(rel);
    else throw Error('Arquivo especial não permitido: '+rel);
  }
  return result.sort();
}
for(const p of ['index.html','style.css','css','js','assets']){
  await fs.cp(path.join(root,p),path.join(out,p),{recursive:true,errorOnExist:true,force:false});
}
const original=await walk(out), changed=[];
const replace=(s)=>s.replaceAll('ADM-DIR','ESTUDO-INTEGRADO').replaceAll('adm-dir','estudo-integrado').replaceAll('admDir','estudoIntegrado');
for(const p of original){
  if(p!=='index.html'&&!(p.startsWith('js/')&&!p.startsWith('js/data/')&&p.endsWith('.js')))continue;
  const file=path.join(out,p), before=await fs.readFile(file,'utf8');
  let after=replace(before);
  if(p==='index.html'){
    after=after.replace('ESTUDO-INTEGRADO v2.0 — Administração e Direito Administrativo','ESTUDO-INTEGRADO — Base Fase 2B')
      .replace('id="brandSubtitle">Administração e Direito Administrativo','id="brandSubtitle">Administração e Direito Administrativo · Base 2B')
      .replace('id="appVersionBadge">v2.0','id="appVersionBadge">Fase 2B');
  }
  if(p==='js/config/google-drive-oauth.js'){
    after=after.replace(/enabled:\s*true/,'enabled: false').replace(/clientId:\s*'[^']*'/,"clientId: ''");
  }
  if(p==='js/core/progress-identity.js'){
    after=after.replace('(?:pt-estudo|info-estudo|','(?:adm-dir|pt-estudo|info-estudo|');
  }
  if(p==='js/features/about.js'){
    after=after.replace(' ou usar o Google Drive manualmente por botão após autorização da conta Google','; o Google Drive está temporariamente desabilitado até a validação da Fase 2F')
      .replace('27 módulos com diagnóstico, aulas e 757 questões autorais, além de questões reais em lotes com seus gabaritos de origem.','Base inicial da Fase 2B: os 27 módulos de Administração e Direito Administrativo, com os conteúdos originais preservados. As outras disciplinas serão incorporadas nas próximas fases.')
      .replace('Repositório ESTUDO-INTEGRADO','Repositório de origem ADM-DIR');
  }
  if(p==='js/features/modules.js'){
    after=after.replace('Questões reais serão incluídas em lotes posteriores.','Os lotes de questões reais existentes também estão disponíveis no Banco de Questões.');
  }
  if(after!==before){await fs.writeFile(file,after);changed.push(p);}
}
const files=[];
for(const p of original){
  const a=await fs.readFile(path.join(root,p)),b=await fs.readFile(path.join(out,p));
  const same=a.equals(b);
  if(p.startsWith('js/data/')||p.startsWith('assets/')||p.startsWith('css/')||p==='style.css')assert.ok(same,'Conteúdo ou estilo alterado: '+p);
  files.push({path:p,bytes:b.length,sourceSha256:sha(a),sha256:sha(b),identico:same});
}
for(const p of original.filter(x=>x==='index.html'||(x.startsWith('js/')&&!x.startsWith('js/data/')&&x.endsWith('.js')))){
 const s=await fs.readFile(path.join(out,p),'utf8');
 assert.ok(!s.includes('admDir.v1.state')&&!s.includes('admDir.ui.theme'),'Chave antiga encontrada em '+p);
}
await fs.mkdir(path.join(out,'docs'),{recursive:true});
await fs.writeFile(path.join(out,'docs','manifesto-fase-2b.json'),JSON.stringify({fase:'2B',source,arquivos:files.length,alterados:changed,files},null,2)+'\n');
await fs.writeFile(path.join(out,'docs','RELATORIO-FASE-2B.md'),[
'# Fase 2B — base do motor compartilhado','',
'Base inicial exclusivamente ADM-DIR, extraída do commit '+source.commit+'.',
'Os dados pedagógicos, CSS e recursos visuais são copiados sem alteração e comparados byte a byte.',
'Identidade nova: estudo-integrado / estudoIntegrado.v1.state / estudoIntegrado.ui.theme.',
'Google Drive desabilitado até homologação da Fase 2F; nenhum backup de origem é lido ou alterado.',
'Não há migração automática. Os demais conteúdos e o seletor global entram nas fases seguintes.',
'Arquivos copiados: '+files.length+'; arquivos técnicos adaptados: '+changed.length+'.',
'Os resultados da auditoria 2A e os testes de regressão completos são requisitos para avançar à integração de conteúdos.',
'Os testes originais permanecem nos repositórios de origem, referenciados por commit.'
].join('\n')+'\n');
console.log('Base preparada:',files.length,'arquivos; conteúdos e CSS verificados sem alterações.');
