import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('preview-fase-2f'),out=path.resolve('docs/fase-3a/gerado');await fs.mkdir(out,{recursive:true});
const server=http.createServer(async(req,res)=>{try{let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');const data=await fs.readFile(p);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');res.end(data);}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome'});const ctx=await browser.newContext({viewport:{width:1100,height:700}}),page=await ctx.newPage(),other=await ctx.newPage(),errors=[];
 for(const p of [page,other])p.on('pageerror',e=>errors.push(e.message));
 const ids=['adm','pt','inf','const','mat'],keys=['estudoIntegrado.v1.state','estudoIntegrado.pt.v1.state','estudoIntegrado.inf.v1.state','estudoIntegrado.const.v1.state','estudoIntegrado.mat.v1.state'];
 const target=id=>url+(id==='adm'?'':'disciplinas/'+id+'/')+'?context='+id+'&route=estatisticas';
 const wait=()=>page.waitForFunction(()=>document.querySelector('#gs-status')?.dataset.status==='complete');
 const numbers=()=>page.locator('#gs-summary .journey-stat-value').allTextContents();
 const data=()=>page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys);
 await page.goto(url+'?context=all&route=dashboard');await page.getByRole('link',{name:'Abrir Estatísticas Gerais',exact:true}).click();await page.waitForURL('**/estatisticas-gerais.html');await wait();
 assert.deepEqual(await numbers(),['0','0','0','—','0']);assert.equal(await page.locator('#gs-modules tbody tr').count(),141);
 await page.evaluate(async({ids,keys})=>{for(let i=0;i<ids.length;i++){
  const root=ids[i]==='adm'?'/js':'/disciplinas/'+ids[i]+'/js';
  const {createInitialState}=await import(root+'/core/state.js'),{recordQuestionAttempt}=await import(root+'/core/question-attempts.js'),qm=await import(root+'/data/questions.js'),q=(qm.ACTIVE_QUESTIONS??qm.QUESTIONS)[0],s=createInitialState();
  for(let j=0;j<=i;j++)recordQuestionAttempt(s,q.id,i===0?(q.answer+1)%q.options.length:q.answer,'banco',{at:'2026-12-'+String(10+j).padStart(2,'0')+'T12:00:00Z'});
  s.progress.simulados={history:[{id:'SIM-123',area:'todas',total:i+1,correct:1,score:Math.round(100/(i+1)),finishedAt:'2026-12-10T12:00:00Z'}]};localStorage.setItem(keys[i],JSON.stringify(s));
 }},{ids,keys});
 await page.waitForFunction(()=>document.querySelector('#gs-summary .journey-stat-value')?.textContent==='15');
 assert.deepEqual(await numbers(),['15','14','1','93,3%','5']);assert.equal(await page.locator('#gs-sims tbody tr').count(),5);assert.equal(await page.locator('#gs-timeline tbody tr').count(),1);
 const before=await data();
 await page.locator('#gs-discipline').selectOption('adm');assert.deepEqual(await numbers(),['1','0','1','0%','1']);assert.equal(await page.locator('#gs-modules tbody tr').count(),27);
 await page.locator('#gs-source').selectOption('simulado');assert.deepEqual(await numbers(),['0','0','0','—','0']);await page.locator('#gs-clear').click();assert.deepEqual(await numbers(),['15','14','1','93,3%','5']);
 await page.locator('#gs-search').fill('ADM-01');assert.equal(await page.locator('#gs-modules tbody tr').count(),1);await page.locator('#gs-clear').click();
 await page.locator('#gs-from').fill('2026-12-11');await page.locator('#gs-from').dispatchEvent('change');assert.equal((await numbers())[0],'10');await page.locator('#gs-clear').click();
 await page.reload();await wait();assert.deepEqual(await numbers(),['15','14','1','93,3%','5']);assert.deepEqual(await data(),before);
 for(const id of ids){await page.goto(target(id));await page.locator('#main').getByRole('heading',{name:'Estatísticas de estudo',exact:true}).waitFor();assert.deepEqual(await data(),before);}
 await page.goto(url+'jornada-geral.html');await page.getByRole('link',{name:'Estatísticas Gerais',exact:true}).click();await wait();
 await other.goto(target('pt'));await other.evaluate(k=>localStorage.setItem(k,'malformado'),keys[1]);await page.waitForFunction(()=>document.querySelector('#gs-status').dataset.status==='partial');assert.match(await page.locator('#gs-status').textContent(),/Português/);assert.equal((await numbers())[0],'13');
 await other.evaluate(({k,v})=>localStorage.setItem(k,v),{k:keys[1],v:before[1]});await wait();assert.equal((await numbers())[0],'15');
 await page.screenshot({path:path.join(out,'estatisticas-gerais-desktop.png'),fullPage:true});await page.setViewportSize({width:320,height:700});await page.locator('[data-theme-toggle]').click();assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('dark')),true);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow mobile');await page.screenshot({path:path.join(out,'estatisticas-gerais-mobile.png'),fullPage:true});assert.deepEqual(await data(),before);assert.deepEqual(errors,[]);
 console.log('3A.5 Chrome: visão geral, jornada, cinco estatísticas individuais, cálculo ponderado, filtros, recarga, parcialidade, mobile 320px e preservação OK.');
 await fs.writeFile(path.join(out,'resultado-estatisticas-gerais.json'),JSON.stringify({responses:15,correct:14,wrong:1,rate:'93,3%',modules:141,filters:'OK',partial:'OK',readOnly:'OK',mobile:'OK'},null,2));await ctx.close();
}finally{await browser?.close();await new Promise(r=>server.close(r))}
