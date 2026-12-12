import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('preview-fase-2f'),out=path.resolve('docs/fase-3a/gerado');
await fs.mkdir(out,{recursive:true});
const server=http.createServer(async(req,res)=>{try{
 let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+path.sep))throw Error('path');
 if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');const data=await fs.readFile(p);
 res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');res.end(data);
}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({viewport:{width:1100,height:700}}),page=await context.newPage(),other=await context.newPage(),errors=[];
 for(const p of [page,other])p.on('pageerror',e=>errors.push(e.message));
 const ids=['adm','pt','inf','const','mat'],keys=['estudoIntegrado.v1.state','estudoIntegrado.pt.v1.state','estudoIntegrado.inf.v1.state','estudoIntegrado.const.v1.state','estudoIntegrado.mat.v1.state'];
 const target=id=>url+(id==='adm'?'':'disciplinas/'+id+'/')+'?context='+id+'&route=jornada';
 const wait=(p,v,status='complete')=>p.waitForFunction(({v,status})=>{const e=document.querySelector('#globalXpSlot');return e?.dataset.xpStatus===status&&e.querySelector('.global-xp-value').textContent===v;},{v,status});
 const data=()=>page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys);
 await page.goto(url+'?context=all&route=dashboard');
 await page.getByRole('link',{name:'Abrir Minha Jornada Geral',exact:true}).click();await page.waitForURL('**/jornada-geral.html');await wait(page,'0');
 await page.waitForFunction(()=>document.querySelector('#gj-status').dataset.status==='complete');
 assert.equal(await page.locator('#gj-streak').textContent(),'0');
 await page.evaluate(async({ids,keys})=>{for(let i=0;i<ids.length;i++){
  const root=ids[i]==='adm'?'/js':'/disciplinas/'+ids[i]+'/js';
  const {createInitialState}=await import(root+'/core/state.js'),{recordJourneyEvent}=await import(root+'/core/study-journey.js');
  const s=createInitialState();for(let n=2;n>=0;n--){const date=new Date();date.setHours(12,0,0,0);date.setDate(date.getDate()-n);recordJourneyEvent(s,{type:'simulado',itemId:'SIM-'+n},date);}localStorage.setItem(keys[i],JSON.stringify(s));
 }},{ids,keys});
 await wait(page,'450');await page.waitForFunction(()=>document.querySelector('#gj-streak').textContent==='3');
 const baseline=await data();assert.equal(await page.locator('#gj-disciplines article').count(),5);
 assert.equal(await page.locator('#gj-achievements article').count(),6);assert.equal(await page.locator('#gj-history li').count(),12);
 await page.locator('#gj-more').click();assert.equal(await page.locator('#gj-history li').count(),15);
 await page.locator('#gj-filter').selectOption('pt');assert.equal(await page.locator('#gj-history li').count(),3);
 const month=await page.locator('#gj-month').textContent();await page.locator('#gj-prev').click();assert.notEqual(await page.locator('#gj-month').textContent(),month);await page.locator('#gj-next').click();assert.equal(await page.locator('#gj-month').textContent(),month);
 await page.locator('#gj-goal').selectOption('3');await page.waitForFunction(()=>JSON.parse(localStorage.getItem('estudoIntegrado.ui.globalJourneyGoal.v1')).goal===3);
 await page.reload();await wait(page,'450');await page.waitForFunction(()=>document.querySelector('#gj-goal').value==='3');
 assert.deepEqual(await data(),baseline);
 for(const id of ids){
  await page.goto(target(id));await wait(page,'450');await page.locator('#main').getByRole('heading',{name:/Minha Jornada/i}).first().waitFor();
  await page.locator('#globalXpSlot').click();await page.waitForURL('**/jornada-geral.html');await wait(page,'450');
  await page.waitForFunction(()=>document.querySelector('#gj-status').dataset.status==='complete');
  assert.deepEqual(await data(),baseline,id);
 }
 await other.goto(target('pt'));await wait(other,'450');await other.evaluate(k=>localStorage.setItem(k,'bad-json'),keys[1]);
 await wait(page,'360','partial');await page.waitForFunction(()=>document.querySelector('#gj-status').dataset.status==='partial');assert.match(await page.locator('#gj-status').textContent(),/Português/);
 await other.evaluate(({k,v})=>localStorage.setItem(k,v),{k:keys[1],v:baseline[1]});await wait(page,'450');await page.waitForFunction(()=>document.querySelector('#gj-status').dataset.status==='complete');
 await page.screenshot({path:path.join(out,'jornada-geral-desktop.png'),fullPage:true});
 await page.setViewportSize({width:320,height:700});await page.locator('[data-theme-toggle]').click();
 assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('dark')),true);
 const box=await page.locator('#globalXpSlot').boundingBox();assert.ok(box.x>=0&&box.x+box.width<=321);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow mobile');
 await page.screenshot({path:path.join(out,'jornada-geral-mobile.png'),fullPage:true});
 assert.deepEqual(await data(),baseline);assert.deepEqual(errors,[]);
 console.log('3A.4 Chrome: visão geral, cinco links XP, jornadas individuais, calendário, metas persistidas isoladamente, histórico, parcialidade, tema e 320px OK.');
 await fs.writeFile(path.join(out,'resultado-jornada-geral.json'),JSON.stringify({xp:450,days:3,events:15,individualLinks:5,overview:'OK',goal:'OK',history:'OK',partial:'OK',mobile:'OK',preservation:'OK'},null,2));
 await context.close();
}finally{await browser?.close();await new Promise(r=>server.close(r))}
