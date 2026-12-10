import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
const server=http.createServer(async(req,res)=>{try{
 const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 const f=p===root?path.join(root,'index.html'):p;
 if(!f.startsWith(root+path.sep))throw Error('path');
 const data=await fs.readFile(f);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'})[path.extname(f)]||'application/octet-stream');res.end(data);
}catch{res.statusCode=404;res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({viewport:{width:1280,height:850}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.locator('#study-discipline').waitFor();
 assert.equal(await page.locator('#study-discipline').inputValue(),'adm');
 assert.equal(await page.locator('.nav-item').count(),11);
 await page.locator('.sidebar [data-nav="modulos"]').click();
 await page.locator('[data-module-id="ADM-01"]').click();
 await page.locator('[data-action="diagnostic-open"]').waitFor();
 const before=await page.evaluate(()=>{localStorage.setItem('admDir.v1.state','sentinela');return localStorage.getItem('estudoIntegrado.v1.state')});
 for(const id of ['pt','mat','inf','const']){
  await page.locator('#study-discipline').selectOption(id);
  await page.getByText('Disciplina em preparação',{exact:true}).waitFor();
  assert.equal(await page.locator('[data-module-id]').count(),0);
 }
 assert.equal(await page.evaluate(()=>localStorage.getItem('estudoIntegrado.v1.state')),before);
 await page.reload();await page.locator('#study-discipline').waitFor();assert.equal(await page.locator('#study-discipline').inputValue(),'const');
 for(const route of ['dashboard','modulos','banco-questoes','flashcards','revisao','erros','simulados','jornada','estatisticas']){
  await page.locator('.sidebar [data-nav="'+route+'"]').click();await page.getByText('Disciplina em preparação',{exact:true}).waitFor();
 }
 await page.locator('.sidebar [data-nav="sobre"]').click();assert.equal(await page.getByText('Disciplina em preparação',{exact:true}).count(),0);
 await page.locator('#study-discipline').selectOption('all');
 await page.locator('.sidebar [data-nav="modulos"]').click();assert.equal(await page.locator('.study-discipline-card').count(),5);
 await page.locator('[data-study-context="adm"]').click();await page.locator('[data-module-id="ADM-01"]').waitFor();
 await page.locator('[data-module-id="ADM-01"]').click();await page.locator('[data-action="diagnostic-open"]').waitFor();
 assert.equal(await page.evaluate(()=>localStorage.getItem('admDir.v1.state')),'sentinela');
 await page.setViewportSize({width:390,height:844});
 await page.locator('[data-action="toggle-sidebar"]').click();
 await page.locator('#study-discipline').selectOption('pt');await page.getByText('Disciplina em preparação',{exact:true}).waitFor();
 assert.deepEqual(errors,[]);
 console.log('Chromium: menu, contexto, recarga, bloqueio de disciplinas pendentes, módulo original, armazenamento e navegação móvel OK.');
}finally{await browser?.close();await new Promise(r=>server.close(r));}
