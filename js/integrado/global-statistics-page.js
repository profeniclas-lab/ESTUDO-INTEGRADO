import {collectGeneralResultSummaries} from './general-simulation-results.js';
import {readGlobalProgress,PROGRESS_SOURCES} from './global-progress.js';
import {buildGlobalStatistics,totals,simulationTotals,filterAttempts,monthlyStats} from './global-statistics.js';
import {DISCIPLINES} from '../config/disciplines.js';
import {localDateKey} from '../core/study-journey.js';
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fmt=n=>Number(n).toLocaleString('pt-BR'),pct=n=>n===null?'—':n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
const labels=Object.fromEntries(DISCIPLINES.map(d=>[d.id,d.label])),keys=new Set(PROGRESS_SOURCES.map(s=>s.key));
const fields=['discipline','module','difficulty','origin','source','from','to'];
let model,signature='',running=false,again=false,limit=12;
for(const d of DISCIPLINES){const o=document.createElement('option');o.value=d.id;o.textContent=d.label;$('gs-discipline').append(o);}
const link=d=>(d==='adm'?'index.html':'disciplinas/'+d+'/index.html')+'?context='+d+'&amp;route=estatisticas';
const tile=(t,v,h,i)=>'<article class="journey-stat"><div class="journey-stat-icon" aria-hidden="true">'+i+'</div><div><p class="journey-stat-name">'+esc(t)+'</p><strong class="journey-stat-value">'+esc(v)+'</strong><small>'+esc(h)+'</small></div></article>';
const table=(label,headers,rows)=>rows.length?'<div class="gs-scroll" role="region" aria-label="'+esc(label)+'" tabindex="0"><table class="gs-table"><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p class="journey-help">Nenhum registro para esta seleção.</p>';
const bar=(label,t,available=true,extra='')=>'<article class="gs-bar-row"><div class="gs-bar-label"><strong>'+esc(label)+'</strong><small>'+(available?fmt(t.correct)+'/'+fmt(t.total)+' · '+pct(t.rate):'Dados indisponíveis')+'</small></div><div class="gs-track" role="img" aria-label="'+esc(available?pct(t.rate):'Indisponível')+'"><span style="width:'+(available&&t.rate!==null?t.rate:0)+'%"></span></div>'+extra+'</article>';
function filter(){return {discipline:$('gs-discipline').value,moduleId:$('gs-module').value,difficulty:$('gs-difficulty').value,origin:$('gs-origin').value,source:$('gs-source').value,from:$('gs-from').value,to:$('gs-to').value};}
function updateModules(){
 if(!model)return;const d=$('gs-discipline').value,select=$('gs-module'),prior=select.value;
 select.replaceChildren(new Option('Todos','all'),...model.modules.filter(m=>d==='all'||m.discipline===d).map(m=>new Option(m.id+' — '+m.title,m.id)));
 if([...select.options].some(o=>o.value===prior))select.value=prior;
}
function render(){
 if(!model)return;const f=filter(),scope=model.disciplines.filter(r=>f.discipline==='all'||r.id===f.discipline),complete=scope.every(r=>r.available),known=scope.some(r=>r.available);
 const status=$('gs-status');status.dataset.status=complete?'complete':known?'partial':'unavailable';
 const issues=model.disciplines.flatMap(r=>Object.entries(r.issues)).reduce((n,[k,v])=>n+(!['legacy','duplicates','simDuplicates'].includes(k)?v:0),0);
 status.textContent=(complete?'Fontes selecionadas disponíveis.':known?'Dados parciais: '+scope.filter(r=>r.available).length+' de '+scope.length+' fontes disponíveis. Indisponíveis: '+scope.filter(r=>!r.available).map(r=>labels[r.id]).join(', ')+'.':'Dados indisponíveis para a seleção.')+' '+(issues?'Há ressalvas nos registros; consulte a seção de qualidade.':'')+' Catálogo: '+fmt(model.catalog)+' questões ativas.';
 if(f.from&&f.to&&f.from>f.to){status.textContent+=' Período inválido: a data inicial é posterior à final.';}
 const rows=filterAttempts(model.attempts,f),t=totals(rows),v=n=>known?fmt(n):'—';
 $('gs-summary').innerHTML=tile('Tentativas registradas',v(t.total),'Respostas detalhadas disponíveis','📝')+tile('Acertos',v(t.correct),'Acertos salvos à época','✅')+tile('Erros',v(t.wrong),'Respostas incorretas registradas','❌')+tile('Aproveitamento',known?pct(t.rate):'—',fmt(t.correct)+' de '+fmt(t.total)+' tentativas conhecidas','🎯')+tile('Questões distintas',v(t.distinct),'Sem repetir ID na disciplina','📚');
 $('gs-disciplines').innerHTML=scope.map(r=>bar(labels[r.id],totals(rows.filter(x=>x.discipline===r.id)),r.available,'<a class="gs-link" href="'+link(r.id)+'">Estatísticas individuais</a>')).join('');
 $('gs-difficulties').innerHTML=[['facil','Fácil'],['media','Média'],['dificil','Difícil'],['desconhecida','Não registrada']].map(([k,l])=>bar(l,totals(rows.filter(r=>r.difficulty===k)),known)).join('');
 $('gs-origins').innerHTML=[['real','Reais'],['autoral','Autorais']].map(([k,l])=>bar(l,totals(rows.filter(r=>r.origin===k)),known)).join('');
 const search=$('gs-search').value.toLocaleLowerCase('pt-BR'),ms=$('gs-module-status').value,allMods=model.modules.filter(m=>f.discipline==='all'||m.discipline===f.discipline);
 $('gs-module-summary').textContent=allMods.filter(m=>m.started===true).length+' iniciados · '+allMods.filter(m=>m.completed===true).length+' concluídos · '+allMods.filter(m=>m.started===null).length+' indisponíveis · '+allMods.length+' cadastrados. Conclusão segue os critérios individuais (75 pontos).';
 const mods=allMods.filter(m=>(f.moduleId==='all'||m.id===f.moduleId)&&(!search||(m.id+' '+m.title).toLocaleLowerCase('pt-BR').includes(search))&&(ms==='all'||ms==='started'&&m.started===true||ms==='completed'&&m.completed===true||ms==='unavailable'&&m.started===null));
 $('gs-modules').innerHTML=table('Módulos',['Módulo','Respostas','Acertos','Erros','Taxa','Percurso','Situação'],mods.map(m=>{
 const a=totals(rows.filter(r=>r.discipline===m.discipline&&r.moduleId===m.id));return [esc(m.id+' — '+m.title),m.started===null?'—':fmt(a.total),m.started===null?'—':fmt(a.correct),m.started===null?'—':fmt(a.wrong),pct(a.rate),pct(m.achievement),m.started===null?'Indisponível':m.completed?'Concluído':m.started?'Em andamento':'Não iniciado'];
 }));
 const sims=model.simulations.filter(s=>(f.discipline==='all'||s.discipline===f.discipline)&&(!f.from||localDateKey(new Date(s.at))>=f.from)&&(!f.to||localDateKey(new Date(s.at))<=f.to)).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));
 $('gs-timeline').innerHTML=table('Evolução mensal',['Mês','Respostas','Acertos','Taxa','Simulados','Taxa nos simulados'],monthlyStats(rows,sims).map(x=>[esc(x.month),fmt(x.total),fmt(x.correct),pct(x.rate),fmt(x.sim.count),pct(x.sim.rate)]));
 const st=simulationTotals(sims);$('gs-sims-summary').textContent=known?fmt(st.count)+' simulados · '+fmt(st.correct)+'/'+fmt(st.total)+' acertos · '+pct(st.rate)+' de acertos ponderados pelas questões.':'Resultados indisponíveis.';
 $('gs-sims').innerHTML=table('Histórico dos simulados',['Disciplina','Data','Escopo','Acertos','Total','Taxa'],sims.slice(0,limit).map(s=>[esc(labels[s.discipline]),esc(new Date(s.at).toLocaleDateString('pt-BR')),esc(s.area||'—'),fmt(s.correct),fmt(s.total),pct(100*s.correct/s.total)]));
 $('gs-more').hidden=sims.length<=limit;
 $('gs-general').innerHTML=table('Simulados gerais integrados',['Perfil','Data','Acertos','Erros','Em branco','Total','Taxa','Integração'],(model.general??[]).map(g=>[esc(g.profile),esc(new Date(g.at).toLocaleDateString('pt-BR')),fmt(g.correct),fmt(g.wrong),fmt(g.blank),fmt(g.total),pct(g.rate),g.complete?'Completa':'Parcial ou conflitante']));
 const legacy=filterAttempts(model.legacy,{discipline:f.discipline,moduleId:f.moduleId,difficulty:f.difficulty,origin:f.origin,from:f.from,to:f.to}),lt=totals(legacy);
 $('gs-quality').innerHTML='<p>'+fmt(lt.total)+' últimas respostas antigas verificáveis nesta seleção ('+fmt(lt.correct)+' corretas). Fora dos totais detalhados.</p>'+table('Ressalvas por disciplina',['Disciplina','Sem catálogo','Inválidos','Duplicados','Conflitos','Gabarito divergente','Resumos inválidos/conflitantes'],scope.map(r=>[esc(labels[r.id]),fmt(r.issues.unknown||0),fmt(r.issues.invalid||0),fmt((r.issues.duplicates||0)+(r.issues.simDuplicates||0)),fmt(r.issues.conflicts||0),fmt(r.issues.mismatch||0),fmt((r.issues.simInvalid||0)+(r.issues.simConflicts||0))]));
}
function storage(){try{return window.localStorage;}catch{return null;}}
async function refresh(){
 if(running){again=true;return;}running=true;
 try{const p=await readGlobalProgress(storage()),sig=JSON.stringify(p);if(sig!==signature){model=await buildGlobalStatistics(p);model.general=collectGeneralResultSummaries(p);signature=sig;updateModules();render();}}
 catch{$('gs-status').dataset.status='unavailable';$('gs-status').textContent='Não foi possível consolidar os dados. Registros originais preservados.';}
 finally{running=false;if(again){again=false;void refresh();}}
}
for(const k of fields)$('gs-'+k).addEventListener('change',()=>{if(k==='discipline')updateModules();limit=12;render();});
$('gs-search').addEventListener('input',render);$('gs-module-status').addEventListener('change',render);$('gs-more').addEventListener('click',()=>{limit+=12;render();});
$('gs-clear').addEventListener('click',()=>{for(const k of fields)$('gs-'+k).value=['from','to'].includes(k)?'':'all';$('gs-search').value='';$('gs-module-status').value='all';limit=12;updateModules();render();});
window.addEventListener('storage',e=>{if(e.key===null||keys.has(e.key))void refresh();});window.addEventListener('focus',()=>void refresh());window.addEventListener('pageshow',()=>void refresh());document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh();});window.setInterval(()=>{if(!document.hidden)void refresh();},1000);void refresh();
