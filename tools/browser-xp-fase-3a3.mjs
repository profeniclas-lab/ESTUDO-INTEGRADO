import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('preview-fase-2f'),out=path.resolve('docs/fase-3a/gerado');
await fs.mkdir(out,{recursive:true});
const server=http.createServer(async(req,res)=>{try{
 let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');
 if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');
 const data=await fs.readFile(p);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');res.end(data);
}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:1100,height:700}});
 const page=await context.newPage(),other=await context.newPage(),errors=[];
 for(const p of [page,other])p.on('pageerror',e=>errors.push(e.message));
 const ids=['adm','pt','inf','const','mat'],keys=['estudoIntegrado.v1.state','estudoIntegrado.pt.v1.state','estudoIntegrado.inf.v1.state','estudoIntegrado.const.v1.state','estudoIntegrado.mat.v1.state'];
 const target=id=>url+(id==='adm'?'':'disciplinas/'+id+'/')+'?context='+id+'&route=modulos';
 const waitXP=(p,v,status='complete')=>p.waitForFunction(({v,status})=>{const e=document.querySelector('#globalXpSlot');return e?.dataset.xpStatus===status&&e.querySelector('.global-xp-value').textContent===v;},{v,status});
 await page.goto(target('adm'));await waitXP(page,'0');
 await page.evaluate(async({ids,keys})=>{
  for(let i=0;i<ids.length;i++){
   const root=ids[i]==='adm'?'/js':'/disciplinas/'+ids[i]+'/js';
   const {createInitialState}=await import(root+'/core/state.js');
   const {recordJourneyEvent}=await import(root+'/core/study-journey.js');
   const state=createInitialState();recordJourneyEvent(state,{type:'simulado',itemId:'SIM-123'},new Date('2026-12-12T12:00:00Z'));localStorage.setItem(keys[i],JSON.stringify(state));
  }
  localStorage.setItem('admDir.v1.state','sentinela-legado');
 },{ids,keys});
 await waitXP(page,'150'); // mesma aba, sem evento storage
 const read=p=>p.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys);
 const baseline=await read(page);
 for(const id of ids){
  await page.goto(target(id));await waitXP(page,'150');await page.locator('[data-module-id]').first().waitFor();
  await page.locator('[data-theme-toggle]').click();await waitXP(page,'150');
  await page.locator('[data-theme-toggle]').click();await waitXP(page,'150');
  assert.deepEqual(await read(page),baseline,id+' leitura alterou registros');
  await page.setViewportSize({width:320,height:420});await waitXP(page,'150');
  const rect=await page.locator('#globalXpSlot').boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=321,id+' XP fora do viewport');
  assert.match(await page.locator('#globalXpSlot').getAttribute('aria-label'),/XP geral: 150/);
  await page.screenshot({path:path.join(out,'xp-'+id+'-320.png')});
  await page.setViewportSize({width:1100,height:700});
 }
 await page.goto(target('adm'));await waitXP(page,'150');
 await other.goto(target('pt'));await waitXP(other,'150');
 // Mudança em outra aba; e recuperação de JSON inválido sem escrita do agregador.
 await other.evaluate(k=>localStorage.setItem(k,'{malformado'),keys[1]);
 await waitXP(page,'120','partial');assert.match(await page.locator('#globalXpSlot').innerText(),/XP parcial/);
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),keys[1]),'{malformado');
 await other.evaluate(({key,raw})=>localStorage.setItem(key,raw),{key:keys[1],raw:baseline[1]});
 await waitXP(page,'150');
 // Atividade de estudo REAL: resposta no banco no motor ADM, com save normal.
 await page.reload();await waitXP(page,'150');await page.locator('[data-nav="banco-questoes"]').click();
 await page.locator('[data-action="bank-start"]').click();
 await page.locator('[data-bank-choice]').first().click();
 await waitXP(page,'155');await waitXP(other,'155');
 const after=await read(page);assert.notEqual(after[0],baseline[0]);assert.deepEqual(after.slice(1),baseline.slice(1));
 assert.equal(await page.evaluate(()=>localStorage.getItem('admDir.v1.state')),'sentinela-legado');
 await page.reload();await waitXP(page,'155');
 await page.locator('[data-nav="jornada"]').click();await page.locator('#main').getByRole('heading',{name:/Minha Jornada/i}).first().waitFor();
 await waitXP(page,'155');
 await page.screenshot({path:path.join(out,'xp-adm-atividade.png')});
 assert.deepEqual(errors,[]);
 console.log('3A.3 Chrome: 5 motores, XP vazio/150/155, atividade real, mesma aba e outra aba, recuperação, reload, tema, 320 px, acessibilidade e chaves preservadas OK');
 await fs.writeFile(path.join(out,'resultado-xp.json'),JSON.stringify({disciplinas:5,empty:0,seeded:150,afterStudy:155,partial:120,otherTab:'OK',sameTab:'OK',readOnly:'OK',mobile320:'OK',journey:'OK'},null,2));
 await context.close();
}finally{await browser?.close();await new Promise(r=>server.close(r))}
