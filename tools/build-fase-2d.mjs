import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=process.cwd(),out=path.join(root,'build-fase-2d'),sources=path.join(root,'.sources-2d');
const config=JSON.parse(await fs.readFile('docs/fontes-fase-2a.json','utf8'));
const specs=[
 {id:'const',source:'dir-constitucional',prefix:'dirConstitucional',name:'DIR-CONSTITUCIONAL',modules:23,questions:854,real:234,lessons:155},
 {id:'pt',source:'pt-estudo',prefix:'ptEstudo',name:'PT-ESTUDO',modules:27,questions:714,real:154,lessons:140},
 {id:'inf',source:'info-estudo',prefix:'infoEstudo',name:'INFO-ESTUDO',modules:26,questions:679,real:159,lessons:130},
 {id:'mat',source:'mat-raclog-estudo',prefix:'matRaclogEstudo',name:'MAT-RACLOG-ESTUDO',modules:38,questions:1053,real:113,lessons:190}
];
const git=(cwd,...args)=>execFileSync('git',args,{cwd,encoding:'utf8',maxBuffer:20*1024*1024}).trim();
const hash=b=>createHash('sha256').update(b).digest('hex');
const write=async(p,s)=>{await fs.mkdir(path.dirname(p),{recursive:true});await fs.writeFile(p,s)};
const read=p=>fs.readFile(p,'utf8');
const anchor=(s,a,b)=>{assert.ok(s.includes(a),'Âncora ausente: '+a.slice(0,110));return s.replace(a,b)};
await fs.mkdir(out);await fs.mkdir(sources,{recursive:true});
const manifest=[];
for(const spec of specs){
 const source=config.repositorios.find(s=>s.id===spec.source),src=path.join(sources,spec.id),dest=path.join(out,'disciplinas',spec.id);
 await fs.mkdir(src);git(src,'init','-q');git(src,'fetch','--depth=1','https://github.com/'+source.repo+'.git',source.commit);git(src,'checkout','--detach','FETCH_HEAD');
 assert.equal(git(src,'rev-parse','HEAD'),source.commit);assert.equal(git(src,'rev-parse','HEAD^{tree}'),source.tree);
 const files=execFileSync('git',['ls-files','-z'],{cwd:src,encoding:'utf8',maxBuffer:20*1024*1024}).split('\0').filter(p=>p&&(/^(?:js|css|assets|content)\//.test(p)||['index.html','style.css'].includes(p)));
 const records=[];
 for(const p of files){
  const a=await fs.readFile(path.join(src,p));let b=a;
  if(p==='index.html'||(p.startsWith('js/')&&!p.startsWith('js/data/')&&p.endsWith('.js'))){
   let s=a.toString('utf8');
   // Troca apenas chaves da própria instalação e literais exatos de identidade/backup.
   s=s.replaceAll(spec.prefix+'.v1.state','estudoIntegrado.'+spec.id+'.v1.state').replaceAll(spec.prefix+'.ui.theme','estudoIntegrado.ui.theme');
   for(const quote of ["'",'"']){
    s=s.replaceAll(quote+spec.source+quote,quote+'estudo-integrado-'+spec.id+quote);
    s=s.replaceAll(quote+spec.source+'-progress-backup'+quote,quote+'estudo-integrado-'+spec.id+'-progress-backup'+quote);
   }
   if(p==='js/config/google-drive-oauth.js')s=s.replace(/clientId:\s*['"][^'"]*['"]/,"clientId: ''").replace(/enabled:\s*true/,'enabled: false');
   if(p==='index.html'){
    s=anchor(s,'<link rel="stylesheet" href="css/navigation.css">','<link rel="stylesheet" href="css/navigation.css">\n<link rel="stylesheet" href="../../css/study-context.css">');
    s=anchor(s,'<nav class="sidebar" id="sidebar" aria-label="Navegação principal">','<nav class="sidebar" id="sidebar" aria-label="Navegação principal">\n<div id="study-context-control" class="study-context-control"></div>');
    s=s.replace(/(<span id="brandName">)[^<]+/,'$1ESTUDO-INTEGRADO').replace(/(<span class="version-badge" id="appVersionBadge">)[^<]+/,'$1Fase 2D').replace(/<title>[^<]+/,'<title>ESTUDO-INTEGRADO — '+spec.name);
   }
   if(p==='js/app.js'){
    s='import {installDisciplineShell} from "../../../js/core/discipline-router.js";\n'+s;
    s=anchor(s,'const state = loadState();','const state = loadState();\ninstallDisciplineShell("'+spec.id+'",state);');
    s=s.replace('document.title = \x60'+spec.name+' —','document.title = \x60ESTUDO-INTEGRADO — '+spec.name+' ·');
   }
   if(p==='js/features/about.js'||p==='js/features/settings.js'){
    // Aviso adicional sem substituir a interface original.
    s=s.replace(/(<section\b[^>]*>)/,'$1<div class="notice">ESTUDO-INTEGRADO · progresso e backup local desta disciplina. Google Drive desabilitado até a Fase 2F.</div>');
   }
   b=Buffer.from(s);
  }
  await write(path.join(dest,p),b);
  const same=a.equals(b);
  if(p.startsWith('js/data/')||p.startsWith('css/')||p.startsWith('assets/')||p.startsWith('content/')||p==='style.css')assert.ok(same,p);
  records.push({path:p,sourceSha256:hash(a),sha256:hash(b),identico:same});
 }
 manifest.push({...spec,commit:source.commit,tree:source.tree,files:records});
}
const put=async(p,s)=>write(path.join(out,p),s);
let registry=await read('js/config/disciplines.js');
registry=registry.replace('modules,ready=false','modules,ready=true').replace('Fase 2C','Fase 2D');
await put('js/config/disciplines.js',registry);
let app=await read('js/app.js');
app='import {navigateDiscipline,applyIncomingRoute} from "./core/discipline-router.js";\n'+app;
app=anchor(app,'let studyContext = readContext();','let studyContext = new URL(location.href).searchParams.get("context")==="all" ? "all" : "adm";\nsaveContext(studyContext);applyIncomingRoute(state);');
app=anchor(app,'  switch (state.navigation.currentRoute) {','  if(studyContext===ALL_CONTEXT){renderDisciplineOverview(mainElement,state.navigation.currentRoute,getRouteTitle(state.navigation.currentRoute));return;}\n  switch (state.navigation.currentRoute) {');
app=anchor(app,'  if(id===studyContext)return;\n  studyContext=saveContext(id);','  if(id===studyContext)return;\n  if(id!=="adm"&&id!==ALL_CONTEXT){navigateDiscipline(id,state.navigation.currentRoute);return;}\n  studyContext=saveContext(id);\n  const url=new URL(location.href);url.searchParams.set("context",studyContext);history.replaceState(null,"",url);');
app=anchor(app,"  if (state.navigation.currentRoute === 'modulos') state.navigation.selectedModuleId = null;\n  commitAndRender();","  if (state.navigation.currentRoute === 'modulos') state.navigation.selectedModuleId = null;\n  if(studyContext===ALL_CONTEXT){renderCurrentPage();return;}\n  commitAndRender();");
app=app.replaceAll('if(!contextAllowsStudy(studyContext,state.navigation.currentRoute)','if(studyContext===ALL_CONTEXT||!contextAllowsStudy(studyContext,state.navigation.currentRoute)');
// O contexto geral tem renderização própria; a proteção anterior não pode bloquear o render.
app=app.replace('if(studyContext===ALL_CONTEXT||!contextAllowsStudy(studyContext,state.navigation.currentRoute)){\n    renderPendingContext','if(!contextAllowsStudy(studyContext,state.navigation.currentRoute)){\n    renderPendingContext');
await put('js/app.js',app);
let ui=await read('js/features/study-context-ui.js');
ui=anchor(ui,'export function renderDisciplineOverview(main){','export function renderDisciplineOverview(main,route="modulos",title="Módulos de estudo"){');
ui=ui.replace('<h1 class="page-title" id="pageTitle">Módulos de estudo</h1><p class="page-subtitle">Escolha uma disciplina. Apenas conteúdos já integrados participam do estudo.</p>','<h1 class="page-title" id="pageTitle">'+ "'+esc(title)+'" +'</h1><p class="page-subtitle">141 módulos · 4.560 questões ativas nas cinco disciplinas. Selecione uma disciplina para abrir esta área. Dados, sessões e backups permanecem separados nesta fase.</p>');
ui=ui.replace("(d.ready?'Ver módulos':'Ver situação')","(d.ready?'Abrir disciplina':'Ver situação')");
await put('js/features/study-context-ui.js',ui);
let html=await read('index.html');html=html.replaceAll('Fase 2C','Fase 2D');await put('index.html',html);
let about=await read('js/features/about.js');about=about.replace('Base da Fase 2C:','Administração na Fase 2D:').replace('O seletor global permite consultar a situação das outras disciplinas, que serão incorporadas na Fase 2D.','As cinco disciplinas estão disponíveis pelo seletor. As estatísticas multidisciplinares serão implementadas na Fase 2G.');await put('js/features/about.js',about);
await put('docs/manifesto-fase-2d.json',JSON.stringify({fase:'2D',base:'4c2c64b95d165e5ffd2ef549596850c7956c8050',disciplinas:manifest},null,2)+'\n');
await put('docs/RELATORIO-FASE-2D.md',['# Fase 2D — Integração de conteúdos','','Cinco disciplinas em um repositório e um seletor comum. Os quatro motores específicos são carregados por navegação na mesma origem, em subdiretórios; não se carregam os seus bancos simultaneamente. A base ADM existente permanece na raiz. Esta estratégia preserva as funcionalidades específicas e evita carregar os dados herdados como disciplinas ativas. Não é ainda um motor único multidisciplinar.','','141 módulos, 4.560 questões ativas (1.163 reais e 3.397 autorais), 761 aulas e 761 cartões de diagnóstico, conforme inventário congelado. MAT/RAC mantém também o conjunto original de versões e itens só estudo. Os hashes dos conteúdos, mídias, CSS e arquivos content são registrados e comparados.','','Cada disciplina utiliza chave de progresso e formato de backup próprios dentro de ESTUDO-INTEGRADO. A chave de ADM existente permanece intacta. Tema compartilhado e seletor global. Nenhuma migração automática; Google Drive desabilitado até Fase 2F. A visão Todas as disciplinas é um catálogo com acesso por matéria; agregação de desempenho e simulados mistos ficam na Fase 2G.','','Testes de origem da Fase 2A continuam com ressalvas; esta entrega valida paridade de conteúdo, isolamento de armazenamento e navegação em navegador, não corrige gabaritos nem comentários pedagógicos.'].join('\n')+'\n');
await put('README.md','# ESTUDO-INTEGRADO\n\nFase 2D — integração de cinco disciplinas. 141 módulos, 4.560 questões ativas, 761 aulas e 761 diagnósticos. Seletor comum, carregamento por disciplina e armazenamento isolado. [Relatório](docs/RELATORIO-FASE-2D.md) · [Manifesto](docs/manifesto-fase-2d.json) · [Testes](https://github.com/profeniclas-lab/ESTUDO-INTEGRADO/actions/workflows/integrar-fase-2d.yml).\n\nOs motores específicos permanecem isolados nesta fase; visão geral não realiza simulados mistos nem consolida progresso. Google Drive desabilitado. Testes legados e revisão pedagógica continuam pendentes. Nenhum repositório de origem modificado.\n');
console.log('Preparadas quatro disciplinas, com',manifest.reduce((n,s)=>n+s.files.length,0),'arquivos verificados.');
