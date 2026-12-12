import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {ROOTS,at} from './audit-fase-2e4.mjs';
import {inspectFeedback} from './audit-pedagogical-2e.mjs';
import {isRealQuestion} from '../js/core/pedagogical-contract.js';
import {load2F,checkNewQuestion} from './contrato-fase-2f.mjs';
const root=process.cwd(),doc='docs/ampliacao-dificeis-2f',exp=await load2F(root);
const f=JSON.parse(await fs.readFile(doc+'/CORRECOES-HOMOLOGACAO.json','utf8'));
const byId=new Map(f.correcoes.map(x=>[x.id,x]));
assert.deepEqual([...byId.keys()].sort(),['Q-RAC-05-001-2F-05','Q-RAC-05-005-2F-02']);
const raw=new Map(),active=new Map(),rows=[],count=(a,k)=>a.reduce((o,x)=>{const v=x[k];o[v]=(o[v]??0)+1;return o},{});
for(const lot of exp.ledger.lotes)for(const file of lot.arquivos){const mod=await at(root,file),arr=Object.values(mod).filter(Array.isArray);assert.equal(arr.length,1,file);for(const q of arr[0]){assert.ok(!raw.has(q.id),q.id);raw.set(q.id,q);}}
for(const [d,dir] of ROOTS){const mod=await at(root,dir+'/js/data/questions.js');for(const q of mod.ACTIVE_QUESTIONS??mod.QUESTIONS){assert.ok(!active.has(q.id),q.id);active.set(q.id,q);const entry=exp.accepted.get(d+':'+q.id);const origem=isRealQuestion(q)?'REAL':entry?'AUTORAL_2F':'AUTORAL_ANTERIOR';rows.push({disciplina:d,modulo:q.moduleId,subtopico:q.subtopicId,id:q.id,origem,dificuldade:q.difficulty,formato:q.type,lote:entry?.p.lote??'',alternativas:q.options.length,comentarios:q.optionComments?.length??0,nota:entry?.r.auditoria.pontuacao??''});}}
assert.equal(raw.size,987);assert.equal(active.size,5547);assert.equal(exp.accepted.size,987);
let patched=0;
for(const [key,{p,r}] of exp.accepted){const original=raw.get(r.id),q=active.get(r.id);assert.ok(original&&q,r.id);let expected=original;const patch=byId.get(r.id);
 if(patch){assert.equal(original.answer,patch.answer);patched++;
  if(patch.field==='stem'){assert.ok(original.stem.endsWith(patch.before));expected={...original,stem:original.stem.replace(patch.before,patch.after)};}
  else{assert.equal(original.options[4],patch.before);assert.equal(original.optionComments[4],patch.beforeComment);expected={...original,options:original.options.map((s,i)=>i===4?patch.after:s),optionComments:original.optionComments.map((s,i)=>i===4?patch.afterComment:s)};}
 }
 assert.deepEqual(q,expected,r.id+' diferença não autorizada');assert.deepEqual(inspectFeedback(q),[]);assert.equal(q.answer,r.auditoria.respostaIndependente);assert.ok(q.challenge&&(q.desafioResposta||r.auditoria.solucaoDesafio));assert.equal(q.difficulty,'dificil');
}
assert.equal(patched,2);
const bools=n=>Array.from({length:2**n},(_,v)=>Array.from({length:n},(_,i)=>Boolean(v&(1<<i))));
const x=bools(3);const target=([m,p,t])=>!(m||(p&&t));const opts=[([m,p,t])=>!m&&(!p||!t),([m,p,t])=>!m||!p||!t,([m,p,t])=>!m&&!p&&!t,([m,p,t])=>m&&!t,([m,p,t])=>p&&t&&!m];
assert.deepEqual(opts.map(fn=>x.every(v=>fn(v)===target(v))),[true,false,false,false,false]);assert.ok(x.some(v=>opts[2](v)&&target(v)));assert.ok(x.some(v=>target(v)&&!opts[2](v)));
const models=bools(4).map(([a,b,c,d])=>[[a,b],[c,d]]),exists=(m,f)=>m.some(f),every=(m,f)=>m.every(f),X=m=>exists(m,([a,v])=>a&&!v),Y=m=>exists(m,([a,v])=>v&&!a),Z=m=>!exists(m,([a])=>a)||!exists(m,([a,v])=>v);
const goal=m=>!(!X(m)&&Y(m)),alt=[m=>!X(m)&&Y(m),m=>X(m)&&!Y(m),m=>!X(m)||Y(m),m=>X(m)||!Y(m),Z];
assert.deepEqual(alt.map(fn=>models.every(m=>fn(m)===goal(m))),[false,false,false,true,false]);assert.equal(new Set(alt.map(fn=>models.map(m=>+fn(m)).join(''))).size,5);
const newer=rows.filter(r=>r.origem==='AUTORAL_2F'),total=(a,k)=>a.reduce((s,x)=>s+Number(x[k]),0);
assert.equal(total(newer,'alternativas'),4785);assert.equal(total(newer,'comentarios'),4785);
const moduleKeys=[...new Set(rows.map(r=>r.modulo))].sort();assert.equal(moduleKeys.length,141);for(const m of moduleKeys)assert.equal(newer.filter(r=>r.modulo===m).length,7);
const summary={ativos:rows.length,novos:newer.length,modulos:moduleKeys.length,lotes:exp.ledger.lotes.length,origem:count(rows,'origem'),dificuldade:count(rows,'dificuldade'),formatos:count(rows,'formato'),novosFormatos:count(newer,'formato'),alternativas:total(newer,'alternativas'),comentarios:total(newer,'comentarios'),notaMediaHistorica:total(newer,'nota')/newer.length,notaMinima:Math.min(...newer.map(x=>x.nota)),notaMaxima:Math.max(...newer.map(x=>x.nota)),correcoes:patched,alertasEstruturaisNovas:0,modulosDetalhados:moduleKeys.map(m=>{const a=rows.filter(r=>r.modulo===m);return {modulo:m,disciplina:a[0].disciplina,total:a.length,origem:count(a,'origem'),dificuldade:count(a,'dificuldade'),formato:count(a,'formato')};}),disciplinas:[...new Set(rows.map(r=>r.disciplina))].map(d=>{const a=rows.filter(r=>r.disciplina===d);return {disciplina:d,total:a.length,origem:count(a,'origem'),dificuldade:count(a,'dificuldade'),formato:count(a,'formato')};}),lotesDetalhados:exp.ledger.lotes.map(l=>{const a=newer.filter(r=>r.lote===l.lote);return {lote:l.lote,disciplina:l.disciplina,modulos:l.modulos,total:a.length,formatos:count(a,'formato'),alternativas:total(a,'alternativas'),notaMedia:total(a,'nota')/a.length};}),limite:'Validação estrutural e revisão dirigida de duas falhas; não certifica mérito semântico, vigência normativa, dificuldade empírica ou ausência de outros erros.'};
const csv=a=>{const keys=Object.keys(a[0]);return '\uFEFF'+keys.join(';')+'\n'+a.map(r=>keys.map(k=>'"'+String(typeof r[k]==='object'?JSON.stringify(r[k]):r[k]??'').replaceAll('"','""')+'"').join(';')).join('\n')+'\n';};
const out=doc+'/homologacao-gerada';await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/inventario-ativo.csv',csv(rows));await fs.writeFile(out+'/modulos.csv',csv(summary.modulosDetalhados));await fs.writeFile(out+'/lotes.csv',csv(summary.lotesDetalhados));await fs.writeFile(out+'/disciplinas.csv',csv(summary.disciplinas));await fs.writeFile(out+'/resumo.json',JSON.stringify(summary,null,2)+'\n');
console.log('Homologação 2F: 987 originais confrontados com itens ativos; 2 correções editoriais exatas; demais 985 idênticos; 8 valorações e 16 modelos; 4785 comentários; inventário e quatro CSVs gerados.');
