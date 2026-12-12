import {readGlobalProgress,PROGRESS_SOURCES} from './global-progress.js';
import {buildGlobalJourney,readGlobalGoal,saveGlobalGoal,calendarMonth,historyPage,GLOBAL_GOAL_KEY} from './global-journey.js';
import {DISCIPLINES} from '../config/disciplines.js';
import {JOURNEY_TITLES,localDateKey} from '../core/study-journey.js';
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fmt=x=>Number(x).toLocaleString('pt-BR');
const labels=Object.fromEntries(DISCIPLINES.map(d=>[d.id,d.label])),names=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],keys=new Set([...PROGRESS_SOURCES.map(s=>s.key),GLOBAL_GOAL_KEY]);
let model,signature='',month=new Date(),limit=12,filter='all',running=false,again=false;
month=new Date(month.getFullYear(),month.getMonth(),1,12);
for(const d of DISCIPLINES){const option=document.createElement('option');option.value=d.id;option.textContent=d.label;$('gj-filter').append(option);}
function storage(){try{return window.localStorage;}catch{return null;}}
const tile=(title,n,hint,icon)=>'<article class="journey-stat"><div class="journey-stat-icon" aria-hidden="true">'+icon+'</div><div><p class="journey-stat-name">'+esc(title)+'</p><strong class="journey-stat-value">'+esc(n)+'</strong><small>'+esc(hint)+'</small></div></article>';
const track=(name,percent)=>'<div class="journey-track" role="progressbar" aria-label="'+esc(name)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></div>';
function renderCalendar(){
 if(!model)return;const {summary:s,snapshot}=model,m=calendarMonth(s,month.getFullYear(),month.getMonth());
 $('gj-month').textContent=month.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 const now=new Date();$('gj-next').disabled=month>=new Date(now.getFullYear(),now.getMonth(),1,12);
 const days=m.days.map(d=>{
  const desc=d.day+' — '+(d.record?Object.entries(JOURNEY_TITLES).filter(([k])=>d.record[k]>0).map(([k,v])=>v+': '+d.record[k]).join(' · ')+(d.active?' · dia ativo':' · atividade parcial'):(snapshot.complete?'sem registro':'sem registro conhecido; dados incompletos'));
  return '<div class="journey-day '+(d.active?'is-active ':d.record?'is-partial ':'')+(d.today?'is-today ':'')+(d.future?'is-future':'')+'" role="img" data-day="'+d.day+'" aria-label="'+esc(desc)+'" title="'+esc(desc)+'"><span>'+d.number+'</span><small aria-hidden="true">'+(d.active?'✓':d.record?'•':'—')+'</small></div>';
 });
 $('gj-calendar').innerHTML='<div class="journey-month-weeknames">'+names.map(n=>'<span>'+n+'</span>').join('')+'</div><div class="journey-month-grid">'+Array.from({length:m.offset},()=>'<span class="journey-day empty" aria-hidden="true"></span>').join('')+days.join('')+'</div>';
}
function renderHistory(){
 if(!model)return;const h=historyPage(model.summary.events,filter,limit);
 $('gj-history').innerHTML=h.total?'<p class="journey-help">'+h.items.length+' de '+h.total+' atividades registradas nesta seleção.</p><ul class="journey-history">'+h.items.map(e=>'<li><span><strong>'+esc(JOURNEY_TITLES[e.type])+'</strong><small>'+esc(labels[e.discipline])+' · '+esc(new Date(e.at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}))+'</small></span><span class="journey-xp-plus">+'+fmt(e.xp)+' XP</span></li>').join('')+'</ul>':'<p class="journey-help">Nenhuma atividade disponível nesta seleção.</p>';
 $('gj-more').hidden=h.items.length>=h.total;
}
function render(){
 const {snapshot:p,summary:s,achievements}=model,full=p.complete,known=p.status!=='unavailable',value=n=>!known?'—':(full?'':'≥ ')+fmt(n);
 const status=$('gj-status');status.dataset.status=p.status;
 status.textContent=full?'Dados das cinco disciplinas disponíveis.':p.status==='partial'?'Dados parciais: '+p.availableCount+' de 5 disciplinas disponíveis. Indisponíveis: '+p.unavailable.map(r=>labels[r.id]).join(', ')+'. Os números são limites inferiores, não totais definitivos.':'XP e jornada indisponíveis. Os dados originais foram preservados.';
 $('gj-streak').textContent=value(s.streak);
 $('gj-summary').innerHTML=tile(full?'XP acumulado':'XP conhecido',known?fmt(p.knownXP):'—','Somente pontos salvos','⚡')+tile('Dias ativos',value(s.activeDays),'Datas únicas entre disciplinas','✅')+tile('Maior sequência',value(s.bestStreak),'Dias consecutivos','🌱')+tile('Atividades',value(s.events.length),'Eventos válidos únicos','📚');
 const goal=$('gj-goal');goal.value=String(s.goal);goal.disabled=!model.goalAvailable;
 $('gj-goal-status').textContent=model.goalAvailable?'Meta geral independente · '+value(s.weekDone)+'/'+s.goal+' dias nesta semana.':'Preferência geral indisponível; referência de 4 dias apenas para leitura. Nenhum dado foi sobrescrito.';
 $('gj-week').innerHTML=(known?track('Progresso conhecido da meta semanal',Math.min(100,Math.round(s.weekDone/s.goal*100))):'')+'<div class="journey-weekdays">'+s.currentWeek.map((d,i)=>'<div class="journey-weekday '+(s.activeKeys.has(d)?'is-active':s.days.has(d)?'is-partial':'')+'"><span class="journey-weekday-name">'+names[i]+'</span><span class="journey-weekday-mark" aria-label="'+d+' '+(s.activeKeys.has(d)?'dia ativo':s.days.has(d)?'atividade parcial':'sem registro conhecido')+'">'+(s.activeKeys.has(d)?'✓':s.days.has(d)?'·':'—')+'</span></div>').join('')+'</div>';
 $('gj-level').innerHTML=known?'<strong class="journey-level-name">'+(full?'':'Pelo menos ')+'Nível '+s.level.number+' · '+esc(s.level.name)+'</strong><p class="journey-level-info">'+(s.level.next?fmt(s.totalXP)+' de '+fmt(s.level.nextXP)+' XP para '+esc(s.level.next):'Último marco disponível')+'</p>'+track('Progresso conhecido até próximo nível',s.level.progress)+'<p class="journey-help">Participação, não aproveitamento.</p>':'<p class="journey-help">Nível indisponível.</p>';
 $('gj-achievements').innerHTML=achievements.map(a=>'<article class="journey-achievement '+(a.availability==='earned'?'is-unlocked':'is-locked')+'"><span class="journey-achievement-icon" aria-hidden="true">'+esc(a.icon)+'</span><strong>'+esc(a.name)+'</strong><small>'+esc(a.description)+'</small><span class="journey-achievement-state">'+({earned:'Conquistada',locked:'A conquistar',unknown:'Não verificável'})[a.availability]+'</span></article>').join('');
 $('gj-disciplines').innerHTML=p.disciplines.map(r=>'<article class="gj-discipline"><strong>'+esc(labels[r.id])+'</strong><small>'+(r.available?fmt(r.xp)+' XP · '+fmt(r.events.length)+' atividades':'Dados indisponíveis')+'</small><a class="btn" href="'+(r.id==='adm'?'index.html':'disciplinas/'+r.id+'/index.html')+'?context='+r.id+'&amp;route=jornada">Abrir jornada individual</a></article>').join('');
 renderCalendar();renderHistory();
}
async function refresh(){
 if(running){again=true;return;}running=true;
 try{const now=new Date(),p=await readGlobalProgress(storage()),g=readGlobalGoal(storage()),sig=JSON.stringify([p,g,localDateKey(now)]);
  if(sig!==signature){model=await buildGlobalJourney(p,g,now);signature=sig;render();}
 }catch{$('gj-status').dataset.status='unavailable';$('gj-status').textContent='Não foi possível consolidar a jornada. Seus dados foram preservados.';}
 finally{running=false;if(again){again=false;void refresh();}}
}
$('gj-goal').addEventListener('change',()=>{const result=saveGlobalGoal(storage(),Number($('gj-goal').value));if(!result.ok){$('gj-goal-status').textContent='Não foi possível salvar a meta geral.';if(model)$('gj-goal').value=String(model.settings.goal);return;}signature='';void refresh();});
$('gj-prev').addEventListener('click',()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1,12);renderCalendar();});
$('gj-next').addEventListener('click',()=>{const n=new Date(month.getFullYear(),month.getMonth()+1,1,12),now=new Date();if(n<=new Date(now.getFullYear(),now.getMonth(),1,12)){month=n;renderCalendar();}});
$('gj-filter').addEventListener('change',()=>{filter=$('gj-filter').value;limit=12;renderHistory();});
$('gj-more').addEventListener('click',()=>{limit+=12;renderHistory();});
window.addEventListener('storage',e=>{if(e.key===null||keys.has(e.key))void refresh();});window.addEventListener('pageshow',()=>void refresh());window.addEventListener('focus',()=>void refresh());document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh();});window.setInterval(()=>{if(!document.hidden)void refresh();},1000);void refresh();
