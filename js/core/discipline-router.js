import {DISCIPLINES,normalizeContext} from '../config/disciplines.js';
import {saveContext} from './study-context.js';
export const ROUTES=Object.freeze(['dashboard','modulos','banco-questoes','flashcards','revisao','erros','simulados','jornada','estatisticas','configuracoes','sobre']);
export const safeRoute=r=>ROUTES.includes(r)?r:'dashboard';
const base=new URL('../../',import.meta.url);
export function contextURL(id,route){
 id=normalizeContext(id);
 const url=new URL(id==='all'||id==='adm'?'./':'disciplinas/'+id+'/',base);
 url.searchParams.set('context',id);url.searchParams.set('route',safeRoute(route));return url;
}
export function navigateDiscipline(id,route){saveContext(id);location.assign(contextURL(id,route));}
export function applyIncomingRoute(state){
 const url=new URL(location.href),route=url.searchParams.get('route');
 if(route!==null){state.navigation.currentRoute=safeRoute(route);state.navigation.selectedModuleId=null;state.navigation.selectedSubtopicId=null;url.searchParams.delete('route');history.replaceState(null,'',url);}
}
export function installDisciplineShell(id,state){
 const discipline=DISCIPLINES.find(d=>d.id===id);
 if(!discipline)throw Error('Disciplina desconhecida');
 saveContext(id);applyIncomingRoute(state);
 const root=document.getElementById('study-context-control');
 const label=document.createElement('label');label.htmlFor='study-discipline';label.textContent='Disciplina';
 const select=document.createElement('select');select.id='study-discipline';
 for(const d of [{id:'all',label:'Todas as disciplinas'},...DISCIPLINES]){
  const option=document.createElement('option');option.value=d.id;option.textContent=d.label;select.append(option);
 }
 select.value=id;select.addEventListener('change',()=>navigateDiscipline(select.value,state.navigation.currentRoute));
 const status=document.createElement('p');status.textContent='Disponível para estudo · Fase 2D';
 root.replaceChildren(label,select,status);
 const brand=document.getElementById('brandName');if(brand)brand.textContent='ESTUDO-INTEGRADO';
 const subtitle=document.getElementById('brandSubtitle');if(subtitle)subtitle.textContent=discipline.label;
 const version=document.getElementById('appVersionBadge');if(version)version.textContent='Fase 2D';
}
