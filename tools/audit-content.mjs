import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash, randomUUID} from 'node:crypto';
import {execFileSync, spawnSync} from 'node:child_process';

const sha = b => createHash('sha256').update(b).digest('hex');
const stable = v => Array.isArray(v) ? v.map(stable) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])) : v;
const hashRecord = v => sha(JSON.stringify(stable(v)));
const importAt = (root,p) => import(pathToFileURL(path.join(root,p)).href);
const list = (v,name) => {if(!Array.isArray(v)) throw Error(`Exportação ${name} não é array`); return v;};
const object = (v,name) => {if(!v||typeof v!=='object'||Array.isArray(v))throw Error(`Exportação ${name} não é mapa`);return v;};
const real = q => q?.tipo==='REAL'||q?.origem==='REAL';
const authorial = q => !real(q)&&(q?.tipo==='AUTORAL'||String(q?.origem??'').startsWith('AUTORAL'));
const counts = a => ({total:a.length,reais:a.filter(real).length,autorais:a.filter(authorial).length,semClassificacao:a.filter(q=>!real(q)&&!authorial(q)).length});
const duplicateIds = a => {let seen=new Set(), dup=new Set();for(const q of a){if(seen.has(q?.id))dup.add(q?.id??'(sem ID)');seen.add(q?.id);}return [...dup].sort();};
const git = (root,args) => execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:20*1024*1024}).trim();
const gitPaths = root => execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8',maxBuffer:20*1024*1024}).split('\0').filter(Boolean);
const recordHash = (records, idOf = x=>x.id) => records.map(x=>({id:idOf(x),sha256:hashRecord(x)}));

export async function audit(root,source,output,{runTests=true}={}) {
  root=path.resolve(root);output=path.resolve(output);await fs.mkdir(output,{recursive:true});
  const commit=git(root,['rev-parse','HEAD']),tree=git(root,['rev-parse','HEAD^{tree}']);
  if(commit!==source.commit||tree!==source.tree) throw Error(`Referência divergente: ${commit} / ${tree}`);
  if(git(root,['status','--porcelain']))throw Error('Cópia de auditoria não está limpa.');
  const files=gitPaths(root),manifest=[];
  for(const p of files){const full=path.join(root,p);const st=await fs.lstat(full);if(st.isSymbolicLink())manifest.push({path:p,tipo:'symlink',sha256:sha(await fs.readlink(full))});else if(st.isFile()){const bytes=await fs.readFile(full);manifest.push({path:p,bytes:bytes.length,sha256:sha(bytes)});}else manifest.push({path:p,tipo:'outro'});}
  await fs.writeFile(path.join(output,'manifesto-arquivos.json'),JSON.stringify({source,commit,tree,files:manifest},null,2));
  const [m,q,l,d]=await Promise.all(['modules','questions','lessons','diagnostics'].map(n=>importAt(root,`js/data/${n}.js`)));
  const modules=list(m.MODULES,'MODULES'),planned=list(m.ALL_PLANNED_MODULES,'ALL_PLANNED_MODULES');
  const lessons=object(l.LESSONS,'LESSONS'),diagnostics=object(d.DIAGNOSTICS,'DIAGNOSTICS');
  const active=list(q.ACTIVE_QUESTIONS??q.QUESTIONS,'ACTIVE_QUESTIONS/QUESTIONS');
  const allVersions=q.ALL_QUESTION_VERSIONS===undefined?null:list(q.ALL_QUESTION_VERSIONS,'ALL_QUESTION_VERSIONS');
  const onlyStudy=q.STUDY_ONLY_REAL_QUESTIONS===undefined?null:list(q.STUDY_ONLY_REAL_QUESTIONS,'STUDY_ONLY_REAL_QUESTIONS');
  const activeIds=new Set(active.map(x=>x.id));const archived=allVersions?.filter(x=>!activeIds.has(x.id))??null;
  // Executa a função bank() original com seus próprios imports e predicados.
  // Apenas um arquivo temporário é criado no checkout descartável, sem alterar o original.
  const bankPath=path.join(root,'js/features/banco-questoes.js');
  const probe=path.join(path.dirname(bankPath),`audit-probe-${randomUUID()}.mjs`);
  let bank;
  try {const code=await fs.readFile(bankPath,'utf8');if(!/function\s+bank\s*\(/.test(code))throw Error('Função bank() não localizada');await fs.writeFile(probe,code+'\nexport { bank as auditBank };\n',{flag:'wx'});bank=list((await import(pathToFileURL(probe).href)).auditBank(),'bank()');}finally{await fs.rm(probe,{force:true});}
  const moduleIds=new Set(modules.map(x=>x.id)); const topics=new Map(modules.flatMap(x=>x.subtopics.map(t=>[t.id,x.id])));
  const eligibleIds=new Set(bank.map(x=>x.id));const notEligible=active.filter(x=>!eligibleIds.has(x.id));
  const issue=(a,fn)=>a.filter(fn).map(x=>x.id??'(sem ID)');
  const warnings={catalogo:typeof m.validateCatalog==='function'?m.validateCatalog():['Validador não exportado'],idsDuplicadosModulos:duplicateIds(planned),idsDuplicadosAtivas:duplicateIds(active),idsDuplicadosVersoes:allVersions?duplicateIds(allVersions):null,idsDuplicadosSoEstudo:onlyStudy?duplicateIds(onlyStudy):null,ativasSemModulo:issue(active,x=>!moduleIds.has(x.moduleId)),ativasComSubtopicoInvalido:issue(active,x=>topics.get(x.subtopicId)!==x.moduleId),ativasNaoElegiveisBanco:notEligible.map(x=>x.id),questoesBancoSemExplicacao:issue(bank,x=>!String(x.explanation??'').trim()),questoesBancoSemComentariosCompletos:issue(bank,x=>!Array.isArray(x.optionComments)||x.optionComments.length!==x.options.length||x.optionComments.some(c=>!String(c??'').trim())),aulasForaDosSubtopicos:Object.keys(lessons).filter(id=>!topics.has(id)),subtopicosSemAula:[...topics.keys()].filter(id=>!Object.hasOwn(lessons,id))};
  const rows=modules.map(mod=>{const f=a=>a.filter(x=>x.moduleId===mod.id);const diag=typeof d.getDiagnosticCards==='function'?d.getDiagnosticCards(mod):null;return {repo:source.id,area:mod.area,modulo:mod.id,titulo:mod.title,subtopicos:mod.subtopics.length,aulas:mod.subtopics.filter(t=>Object.hasOwn(lessons,t.id)).length,diagnosticos:Array.isArray(diag)?diag.length:null,ativas:counts(f(active)),banco:counts(f(bank)),arquivadas:archived?counts(f(archived)):null,soEstudo:onlyStudy?counts(f(onlyStudy)):null};});
  const report={source,commit,tree,arquivos:files.length,modulosPublicados:modules.length,modulosCatalogo:planned.length,modulosPendentes:planned.length-modules.length,subtopicos:topics.size,aulas:Object.keys(lessons).length,diagnosticosModulos:Object.keys(diagnostics).length,cartoesDiagnostico:Object.values(diagnostics).reduce((a,v)=>a+(Array.isArray(v)?v.length:0),0),ativas:counts(active),banco:counts(bank),arquivadas:archived?counts(archived):null,soEstudo:onlyStudy?counts(onlyStudy):null,ativasNaoElegiveis:counts(notEligible),rows,warnings};
  await fs.writeFile(path.join(output,'hashes-registros.json'),JSON.stringify({modulos:recordHash(planned),aulas:Object.entries(lessons).map(([id,v])=>({id,sha256:hashRecord(v)})),diagnosticos:Object.entries(diagnostics).map(([id,v])=>({id,sha256:hashRecord(v)})),ativas:recordHash(active),banco:recordHash(bank),arquivadas:archived?recordHash(archived):null,soEstudo:onlyStudy?recordHash(onlyStudy):null},null,2));
  const tests=files.filter(p=>/^tests\/.*\.test\.(mjs|js|cjs)$/.test(p));
  if(runTests&&tests.length){const t=spawnSync(process.execPath,['--experimental-default-type=module','--test',...tests],{cwd:root,encoding:'utf8',timeout:240000,maxBuffer:40*1024*1024});const log=(t.stdout??'')+'\n'+(t.stderr??'')+(t.error?'\n'+String(t.error):'');await fs.writeFile(path.join(output,'testes.log'),log);report.testes={arquivos:tests.length,codigoSaida:t.status,erro:t.error?.message??null,resumo:log.split('\n').filter(s=>/^# (tests|suites|pass|fail|cancelled|skipped|todo)\b/.test(s)).slice(-7)};}else report.testes={arquivos:tests.length,executados:false};
  await fs.writeFile(path.join(output,'inventario.json'),JSON.stringify(report,null,2));return report;
}
