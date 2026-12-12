import { DISCIPLINES, ALL_CONTEXT, getContext, availableDisciplines } from '../config/disciplines.js';
import { SYSTEM_ROUTES } from '../core/study-context.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mountContextControl(root,id){
 if(!root)return;
 root.innerHTML='<label for="study-discipline">Disciplina</label><select id="study-discipline" aria-describedby="study-context-status"><option value="all">Todas as disciplinas</option>'+DISCIPLINES.map(d=>'<option value="'+d.id+'">'+esc(d.label)+(d.ready?'':' · Em preparação')+'</option>').join('')+'</select><p id="study-context-status" aria-live="polite"></p>';
 updateContextControl(root,id);
}
export function updateContextControl(root,id){
 if(!root)return;
 const context=getContext(id),select=root.querySelector('select'),status=root.querySelector('#study-context-status');
 if(select)select.value=context.id;
 if(status)status.textContent=context.id===ALL_CONTEXT?availableDisciplines().length+' de '+DISCIPLINES.length+' disciplinas disponíveis':context.ready?'Disponível para estudo':'Em preparação · Fase 2D';
}
export function renderPendingContext(main,id,title){
 const d=getContext(id);
 main.innerHTML='<section aria-labelledby="pageTitle"><h1 class="page-title" id="pageTitle">'+esc(title)+'</h1><p class="page-subtitle">'+esc(d.label)+'</p><div class="notice"><strong>Disciplina em preparação</strong><p>Os conteúdos originais serão integrados na Fase 2D. Nenhuma questão, aula ou estatística de outra disciplina será apresentada como se pertencesse a esta matéria.</p><button type="button" class="btn btn-primary" data-study-context="adm">Estudar Administração e Direito Administrativo</button></div></section>';
}
export function renderDisciplineOverview(main,route="modulos",title="Módulos de estudo"){
 main.innerHTML='<section aria-labelledby="pageTitle"><h1 class="page-title" id="pageTitle">'+esc(title)+'</h1><p class="page-subtitle">141 módulos · 5.547 questões ativas nas cinco disciplinas. Selecione uma disciplina para abrir esta área. Dados, sessões e backups permanecem separados nesta fase.</p><section class="journey-dashboard-mini" aria-label="Jornada integrada"><div class="journey-mini-icon" aria-hidden="true">✨</div><div class="journey-mini-text"><strong>Minha Jornada Geral</strong><p>XP, níveis, conquistas e calendário das cinco disciplinas.</p></div><a class="btn btn-primary" href="jornada-geral.html">Abrir Minha Jornada Geral</a></section><section class="journey-dashboard-mini" aria-label="Estatísticas integradas"><div class="journey-mini-icon" aria-hidden="true">📊</div><div class="journey-mini-text"><strong>Estatísticas Gerais</strong><p>Desempenho, questões, módulos e simulados das cinco disciplinas.</p></div><a class="btn btn-primary" href="estatisticas-gerais.html">Abrir Estatísticas Gerais</a></section><section class="journey-dashboard-mini" aria-label="Simulados integrados"><div class="journey-mini-icon" aria-hidden="true">📝</div><div class="journey-mini-text"><strong>Simulados Gerais</strong><p>Configure e realize provas adaptadas aos perfis de concurso.</p></div><a class="btn btn-primary" href="simulados-gerais.html">Abrir Simulados Gerais</a></section><div class="study-discipline-grid">'+DISCIPLINES.map(d=>'<article class="module-card study-discipline-card"><div class="mod-info"><strong class="mod-title">'+esc(d.label)+'</strong><span class="mod-area">'+d.modules+' módulos '+(d.ready?'disponíveis':'previstos nas origens')+'</span></div><button type="button" class="btn '+(d.ready?'btn-primary':'')+'" data-study-context="'+d.id+'">'+(d.ready?'Abrir disciplina':'Ver situação')+'</button></article>').join('')+'</div></section>';
}
export function prependContextNotice(main,id,route){
 if(id!==ALL_CONTEXT||SYSTEM_ROUTES.includes(route))return;
 const note=document.createElement('div');note.className='notice study-context-notice';
 note.textContent='Visão geral: '+availableDisciplines().length+' de '+DISCIPLINES.length+' disciplinas integradas. Os dados e atividades abaixo incluem somente os conteúdos disponíveis.';
 main.prepend(note);
}
