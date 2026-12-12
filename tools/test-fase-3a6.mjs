import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {verifyShell3A} from './guard-fase-3a.mjs';
import {EXAM_PROFILE_CATALOG as c} from '../js/integrado/exam-profiles.js';
import {auditExamProfiles,loadExamBank,profileCoverage} from '../js/integrado/exam-profile-coverage.js';
const BASE='775b64a596a4b0f84a4d3b842c8f39f298a2e35b',git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
git('merge-base','--is-ancestor',BASE,'HEAD');verifyShell3A();
const expected=["js/integrado/exam-profiles.js","js/integrado/exam-profile-coverage.js","tools/guard-fase-3a.mjs","tools/test-fase-3a6.mjs",".github/workflows/validar-fase-2e4-1-branch.yml","docs/fase-3a/AUDITORIA-3A6.md"];
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),expected.sort());
for(const line of git('diff','--name-status',BASE,'HEAD').split('\n'))assert.match(line,/^[AM]\t/);
for(const p of ['js/data','disciplinas','index.html','estatisticas-gerais.html','jornada-geral.html','js/integrado/global-progress.js','js/integrado/global-journey.js','js/integrado/global-statistics.js','tools/test-fase-3a5.mjs','tools/browser-fase-3a5.mjs','docs/fase-3a/PLANEJAMENTO.md','docs/ampliacao-dificeis-2f/entregas.json','docs/auditoria-pedagogica-2e4/entregas.json'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
assert.equal(c.schemaVersion,1);assert.equal(c.baseBanco,BASE);assert.equal(c.perfis.length,4);
const a=await auditExamProfiles(),bank=await loadExamBank();
assert.equal(a.totalQuestoes,5547);assert.equal(a.totalModulos,141);assert.equal(a.inventario.reduce((n,m)=>n+m.real,0),1163);assert.equal(a.inventario.reduce((n,m)=>n+m.autoral,0),4384);
assert.equal(new Set(c.perfis.map(p=>p.id)).size,4);
const totals=[50,40,50,55],minutes=[240,240,240,300],options=[4,4,5,4],counts=[[26,11,13],[27,6,7],[37,10,3],[34,10,11]],blocks=[[10,10,5,5,10,10],[10,10,20],[10,5,5,10,20],[10,15,30]];
let checks=0;const eq=(x,y)=>{assert.deepEqual(x,y);checks++};
for(let i=0;i<4;i++){
 const p=c.perfis[i],v=a.perfis[i];
 eq(p.totalObjetivas,totals[i]);eq(p.tempo,minutes[i]);eq(p.alternativas,options[i]);eq(p.blocos.map(b=>b.quantidade),blocks[i]);eq(p.questoes.length,p.totalObjetivas);eq(p.version,1);
 assert.match(p.sha256,/^[0-9a-f]{64}$/);assert.ok(p.tempoPagina>=1&&p.tempoPagina<=p.paginas);
 for(const k of ['editalIntegral','gabaritoDefinitivo','anulacoes','penalizacao','minimos','conteudoProgramaticoOficial'])eq(p[k],null);
 eq(p.habilitadoGeracaoOficial,false);eq(p.habilitadoGeracaoAdaptada,false);
 for(let j=0;j<p.questoes.length;j++){
  const q=p.questoes[j],b=p.blocos[q.bloco];eq(q.numero,j+1);assert.ok(q.pagina>=1&&q.pagina<=p.paginas);assert.ok(q.tema&&q.numero>=b.inicio&&q.numero<=b.fim);
  assert.ok(['tematica','parcial','lacuna'].includes(q.aderencia));
  if(q.aderencia==='lacuna')eq(q.modulo,null);else assert.ok(bank.modules.has(q.modulo),q.modulo);
 }
 eq([v.status.tematica,v.status.parcial,v.status.lacuna],counts[i]);eq(v.byBlock.reduce((n,b)=>n+b.tematica+b.parcial+b.lacuna,0),p.totalObjetivas);
 for(const m of v.modules){eq(m.real+m.autoral,m.pool);eq(m.realMesmoNumero+m.autoralMesmoNumero,m.mesmoNumeroAlternativas);assert.ok(m.mesmoNumeroAlternativas<=m.pool);}
 const broken=structuredClone(p);broken.questoes[0].modulo='INVALID';assert.throws(()=>profileCoverage(broken,bank),/Módulo inexistente/);
}
eq(c.perfis[1].blocos.map(b=>b.pontos),[20,20,60]);eq(c.perfis[1].blocos.map(b=>b.pesoMedio),[2,2,3]);eq(c.perfis[1].pontuacaoTotal,100);
for(const i of [0,2,3])eq(c.perfis[i].pontuacaoTotal,null);
eq(c.perfis[3].redacao.modulo,'POR-24');eq(c.perfis[3].redacao.minLinhas,16);eq(c.perfis[3].redacao.maxLinhas,30);eq(c.perfis[3].redacao.minArgumentos,2);eq(c.perfis[3].redacao.peso,null);
eq(c.perfis.reduce((n,p)=>n+p.totalObjetivas,0),195);
fs.writeFileSync('docs/fase-3a/COBERTURA-PERFIS-3A6.json',JSON.stringify(a,null,2)+'\n');
const csv=(r)=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',');
fs.writeFileSync('docs/fase-3a/MAPA-ITENS-3A6.csv',[csv(['perfil','numero','paginaPDF','bloco','tema','modulo','aderencia']),...c.perfis.flatMap(p=>p.questoes.map(q=>csv([p.id,q.numero,q.pagina,p.blocos[q.bloco].nome,q.tema,q.modulo,q.aderencia])))].join('\n')+'\n');
fs.writeFileSync('docs/fase-3a/INVENTARIO-MODULOS-3A6.csv',[csv(['modulo','titulo','total','real','autoral']),...a.inventario.map(m=>csv([m.modulo,m.titulo,m.total,m.real,m.autoral]))].join('\n')+'\n');
console.log(JSON.stringify({fase:'3A.6',assertions:checks,totalQuestoes:a.totalQuestoes,totalModulos:a.totalModulos,perfis:a.perfis.map(p=>({id:p.id,total:p.total,status:p.status,insuficientes:p.modules.filter(m=>m.insuficientePorQuantidade).map(m=>({modulo:m.modulo,necessarias:m.tematica,disponiveis:m.mesmoNumeroAlternativas})),modules:p.modules.length})),geracao:'bloqueada; dados documentais incompletos'},null,2));
