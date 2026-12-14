import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('preview-fase-2f');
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
 const page=await browser.newPage({viewport:{width:1280,height:850}});page.setDefaultTimeout(12000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url+'?context=all&route=modulos');await page.locator('.study-discipline-card').first().waitFor();
 assert.equal(await page.locator('.study-discipline-card').count(),5);
 await page.evaluate(()=>{for(const k of ['admDir','ptEstudo','matRaclogEstudo','infoEstudo','dirConstitucional'])localStorage.setItem(k+'.v1.state','sentinela')});
 for(const [id,mid] of [['const','CONST-01'],['pt','POR-01'],['inf','INF-01'],['mat','MAT-01'],['adm','ADM-01']]){
  await page.locator('#study-discipline').selectOption(id);await page.waitForURL(u=>id==='adm'?u.searchParams.get('context')==='adm':u.pathname.includes('/disciplinas/'+id+'/'));
  await page.locator('.sidebar [data-nav="modulos"]').click();
  await page.locator('[data-module-id="'+mid+'"]').waitFor();
  assert.equal(await page.locator('.sidebar .nav-item').count(),12);
  assert.equal(await page.locator('.sidebar [data-nav]').count(),11);
  assert.equal(await page.locator('.sidebar a.nav-item').filter({hasText:'Backup Geral'}).count(),1);
  const dark=await page.locator('body').evaluate(el=>el.classList.contains('dark'));
  await page.locator('[data-theme-toggle]').click();assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('dark')),!dark);
  await page.locator('[data-theme-toggle]').click();assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('dark')),dark);
  await page.locator('[data-module-id="'+mid+'"]').click();await page.locator('[data-action="diagnostic-open"]').waitFor();
  await page.locator('.sidebar [data-nav="banco-questoes"]').click();
  await page.locator('#main').getByRole('heading',{name:/Banco de Questões/i}).first().waitFor();
  await page.locator('.sidebar [data-nav="flashcards"]').click();await page.locator('#main').getByRole('heading',{name:/Flashcards/i}).first().waitFor();
  await page.locator('.sidebar [data-nav="simulados"]').click();await page.locator('#main').getByRole('heading',{name:/Simulados/i}).first().waitFor();
  await page.locator('.sidebar [data-nav="modulos"]').click();
 }
 for(const k of ['admDir','ptEstudo','matRaclogEstudo','infoEstudo','dirConstitucional'])assert.equal(await page.evaluate(k=>localStorage.getItem(k+'.v1.state'),k),'sentinela');
 await page.locator('#study-discipline').selectOption('all');await page.locator('.study-discipline-card').first().waitFor();
 await page.setViewportSize({width:390,height:844});await page.locator('[data-action="toggle-sidebar"]').click();
 await page.locator('#study-discipline').selectOption('const');await page.waitForURL(u=>u.pathname.includes('/disciplinas/const/'));await page.locator('[data-module-id="CONST-01"]').waitFor();
 assert.deepEqual(errors,[]);
 console.log('Chrome 2F: tema claro/escuro, cinco disciplinas, 11 menus originais e atalho Backup Geral, módulos, banco, flashcards, simulados, troca de contexto, mobile e isolamento de chaves originais OK.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
