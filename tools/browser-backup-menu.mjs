import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import {chromium} from 'playwright';
import {verifyShell3A} from './guard-fase-3a.mjs';
const BASE='4378be7e68d9f3a646962c5ab32971b0cf91cf08',git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim();
const pages=["index.html","disciplinas/pt/index.html","disciplinas/inf/index.html","disciplinas/const/index.html","disciplinas/mat/index.html"];
const allowed=[...pages,'tools/guard-fase-3a.mjs','tools/browser-backup-menu.mjs','tools/browser-fase-2f.mjs','.github/workflows/validar-fase-2e4-1-branch.yml','docs/fase-3a/BACKUP-GERAL.md'];
verifyShell3A();git('merge-base','--is-ancestor',BASE,'HEAD');
assert.deepEqual(git('diff','--name-only',BASE,'HEAD').split('\n').sort(),allowed.sort());
for(const [i,p] of pages.entries()){
 const old=git('show',BASE+':'+p),now=await fs.readFile(p,'utf8'),href=i?'../../backup-geral.html':'backup-geral.html';
 const line='      <a class="nav-item" href="'+href+'" style="text-decoration:none;box-sizing:border-box"><span class="nav-icon" aria-hidden="true">☁️</span><span>Backup Geral</span></a>';
 assert.ok(now.includes(line),p);assert.equal(now.replace(line+'\n','').trim(),old.trim(),p);
}
for(const p of ['js/data','js/core','js/integrado/general-backup.js','js/integrado/general-drive.js','js/integrado/general-backup-page.js','backup-geral.html','jornada-geral.html','docs/auditoria-pedagogica-2e4/entregas.json'])assert.equal(git('rev-parse',BASE+':'+p),git('rev-parse','HEAD:'+p),p);
const root=path.resolve('preview-fase-2f');
const server=http.createServer(async(req,res)=>{try{let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+path.sep)&&p!==root)throw Error('path');if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');const content=await fs.readFile(p);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');res.end(content);}catch{res.statusCode=404;res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
let browser;try{
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:1280,height:800}});
 await context.route('https://accounts.google.com/**',r=>r.abort());
 const page=await context.newPage();
 for(const [i,p] of pages.entries()){
  const id=['adm','pt','inf','const','mat'][i];await page.goto(url+p+'?context='+id);
  const link=page.locator('#sidebar a.nav-item').filter({hasText:'Backup Geral'});
  await link.waitFor({state:'visible'});assert.equal(await link.count(),1);assert.equal(await page.locator('#sidebar [data-nav]').count(),11);
  assert.equal(await link.evaluate(e=>e.previousElementSibling?.dataset.nav),'configuracoes');assert.equal(await link.evaluate(e=>e.nextElementSibling?.dataset.nav),'sobre');
  assert.equal(await link.evaluate(e=>e.href),url+'backup-geral.html');
  await Promise.all([page.waitForURL(url+'backup-geral.html'),link.click()]);
  assert.equal(await page.locator('#export').count(),1);assert.equal(await page.locator('#save').count(),1);
 }
 await context.close();
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await mobile.route('https://accounts.google.com/**',r=>r.abort());
 const m=await mobile.newPage();await m.goto(url+'index.html?context=adm');await m.locator('[data-action="toggle-sidebar"]').click();await m.waitForFunction(()=>document.body.classList.contains('sidebar-open'));await m.waitForFunction(()=>Math.abs(document.querySelector('#sidebar').getBoundingClientRect().left)<2);
 const link=m.locator('#sidebar a.nav-item').filter({hasText:'Backup Geral'});await link.scrollIntoViewIfNeeded();await Promise.all([m.waitForURL(url+'backup-geral.html'),link.click()]);assert.equal(await m.locator('#export').count(),1);await mobile.close();
 console.log(JSON.stringify({status:'ok',disciplinas:5,atalhoMobile:true,menusOriginais:11,motoresIntactos:true,oauthReal:false}));
}finally{await browser?.close();await new Promise(r=>server.close(r));}
