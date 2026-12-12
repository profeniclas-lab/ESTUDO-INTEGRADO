import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('preview-fase-2f'),out=path.resolve('docs/fase-3a/gerado');await fs.mkdir(out,{recursive:true});
const server=http.createServer(async(req,res)=>{try{let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');const data=await fs.readFile(p);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');res.end(data)}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const ctx=await browser.newContext({viewport:{width:1100,height:700}}),a=await ctx.newPage(),b=await ctx.newPage(),errors=[];
 for(const p of [a,b])p.on('pageerror',e=>errors.push(e.message));
 await a.goto(url+'?context=adm&route=dashboard');await b.goto(url+'?context=adm&route=dashboard');
 const key='estudoIntegrado.v1.state',lock='estudoIntegrado.generalSimulation.integration.v1';
 const read=()=>a.evaluate(key=>localStorage.getItem(key),key);

 // Deterministic reproduction on the exact rejected commit. The old select
 // remains enabled while the write waits, so its change is swallowed.
 const old=await ctx.newPage();old.on('pageerror',e=>errors.push(e.message));
 await old.goto(url+'repro-160/?context=adm&route=dashboard');
 await old.locator('#study-discipline').waitFor();
 await b.evaluate(async name=>{let acquired;const got=new Promise(r=>acquired=r);window.__hold=new Promise(r=>window.__release=r);void navigator.locks.request(name,async()=>{acquired();await window.__hold});await got;},lock);
 await old.locator('.sidebar [data-nav="modulos"]').click();
 await old.waitForFunction(async name=>(await navigator.locks.query()).pending.some(l=>l.name===name),lock);
 assert.equal(await old.locator('#study-discipline').isEnabled(),true);
 await old.locator('#study-discipline').selectOption('const');
 assert.ok(new URL(old.url()).pathname.endsWith('/repro-160/'));
 await b.evaluate(()=>window.__release());
 await old.waitForFunction(async name=>!(await navigator.locks.query()).held.some(l=>l.name===name)&&!(await navigator.locks.query()).pending.some(l=>l.name===name),lock);
 assert.ok(new URL(old.url()).pathname.endsWith('/repro-160/'),'old context event was swallowed');
 await old.close();await a.reload();await b.reload();
 // Current build: the exact same pending-write scenario must expose a disabled
 // select and nav, then allow the same action without a second click or timeout.
 for(const id of ['const','pt','inf','mat','adm']){
  await b.evaluate(async name=>{let acquired;const got=new Promise(r=>acquired=r);window.__hold=new Promise(r=>window.__release=r);void navigator.locks.request(name,async()=>{acquired();await window.__hold});await got;},lock);
  await a.locator('.sidebar [data-nav="modulos"]').click();
  await a.waitForFunction(async name=>(await navigator.locks.query()).pending.some(l=>l.name===name),lock);
  assert.equal(await a.locator('#study-discipline').isDisabled(),true);
  assert.equal(await a.locator('.sidebar [data-nav="jornada"]').isDisabled(),true);
  assert.equal(await a.locator('#main').getAttribute('aria-busy'),'true');
  const switching=a.locator('#study-discipline').selectOption(id);
  await b.evaluate(()=>window.__release());
  await switching;
  await a.waitForURL(u=>id==='adm'?u.searchParams.get('context')==='adm':u.pathname.includes('/disciplinas/'+id+'/'));
  await a.locator('#study-discipline').waitFor();
  assert.equal(await a.locator('#study-discipline').inputValue(),id);
 }
 await a.reload();await b.reload();
 console.log('3A.10 reprodução CI160: seletor habilitado descartava evento durante lock; corrigido nas cinco disciplinas.');

 await a.locator('.sidebar [data-nav="modulos"]').click();await a.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'null')?.navigation.currentRoute==='modulos',key);
 await b.reload();
 const original=await read();
 await b.evaluate(async name=>{let acquired;const got=new Promise(r=>acquired=r);window.__hold= new Promise(r=>window.__release=r);void navigator.locks.request(name,async()=>{acquired();await window.__hold});await got;},lock);
 await a.locator('.sidebar [data-nav="jornada"]').click();
 await a.waitForFunction(async name=>(await navigator.locks.query()).pending.some(l=>l.name===name),lock);
 assert.equal(await read(),original);
 const newer=await b.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.metadata.updatedAt='2026-12-12T18:00:00.000Z';const raw=JSON.stringify(s);localStorage.setItem(k,raw);return raw;},key);
 await b.evaluate(()=>window.__release());
 await a.getByRole('alertdialog').waitFor({state:'visible'});assert.equal(await read(),newer);
 await a.reload();await a.locator('.sidebar [data-nav="jornada"]').click();await a.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.navigation.currentRoute==='jornada',key);
 assert.deepEqual(errors,[]);
 await fs.writeFile(path.join(out,'concorrencia-3a10.json'),JSON.stringify({reproduced160:true,contextSwitchFive:true,queued:true,staleWriterBlocked:true,newerSnapshotPreserved:true,reloadWorks:true},null,2));await ctx.close();
 console.log('3A.10 Chrome: mesmo Web Lock, gravação pendente, snapshot concorrente preservado e retomada após reload.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
