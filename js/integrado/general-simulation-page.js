import {correctGeneralSimulation,groupResults,createGeneralResultRepository} from './general-simulation-results.js';
import {commentOrNotice,originalAnswerLabel} from '../core/pedagogical-contract.js';
import {getGeneralProfiles,proposeAdaptation,buildGenerationPlan,preflightGeneralSimulation,questionDependencies,SELECTION_PREFIX} from './general-simulation-generator.js';
import {createSessionRepository,remainingMs,SESSION_PREFIX} from './general-simulation-session.js';
import {loadExamBank} from './exam-profile-coverage.js';
const $=id=>document.getElementById(id),profiles=getGeneralProfiles();
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x};
const button=(text,fn)=>{const x=el('button',text,'btn');x.type='button';x.addEventListener('click',fn);return x};
const status=(s)=>{$('sg-status').textContent=s};
const errorText=c=>({'official-blocked':'Modo fiel bloqueado: faltam cobertura e documentação oficial.','invalid-adaptation':'Escolha ao menos uma referência e informe uma duração inteira de 1 a 1.440 minutos.','insufficient':'Quantidade insuficiente nos módulos indicados.','insufficient-distinct-or-origin':'Não há combinação distinta com a origem escolhida.','conflict':'Outra aba modificou a sessão. Confira os dados recarregados antes de tentar novamente.','storage-unavailable':'Armazenamento indisponível ou sem espaço. A ação não foi confirmada.','lock-unavailable':'Este navegador não oferece bloqueio seguro entre abas. Use um navegador compatível em HTTPS ou localhost.','bank-changed':'O banco mudou; a seleção original não pode ser retomada sem revisão.','already-finished':'A sessão já foi entregue.','asset-unavailable':'Material visual indisponível.','invalid-session':'Registro inválido; não foi sobrescrito.','invalid-selection':'Seleção inválida; não foi sobrescrita.'})[c]??('Operação não concluída: '+c);
let bank,repo,resultRepo,storage,profile=profiles[0],prepared=null,active=null,busy=false,pending=false,configEpoch=0,essayPending=null;
const formIds=['sg-profile','sg-mode','sg-origin','sg-duration','sg-essay'];
function showProfile(){
 profile=profiles.find(p=>p.id===$('sg-profile').value)??profiles[0];
 const proposed=proposeAdaptation(profile.id),box=$('sg-official'),slots=$('sg-slots');
 box.replaceChildren(el('p',profile.banca+' · '+profile.orgao+' · '+profile.cargo+' · '+profile.ano),el('p',profile.totalObjetivas+' objetivas · '+profile.alternativas+' alternativas · '+profile.tempo+' minutos oficiais'+(profile.redacao?' · uma redação':'')));
 const ul=el('ul');for(const b of profile.blocos)ul.append(el('li',b.nome+': '+b.quantidade));box.append(ul,el('p','O modo fiel está bloqueado: cobertura curricular e documentos incompletos.'));
 $('sg-essay-label').hidden=!profile.redacao;$('sg-essay').value='separada';$('sg-duration').value='';
 slots.replaceChildren();
 for(const [i,b] of profile.blocos.entries()){
  const section=el('details',null,'sg-block');section.open=true;section.append(el('summary',b.nome+' — '+b.quantidade+' referências oficiais'));
  for(const q of profile.questoes.filter(q=>q.bloco===i)){
   const label=el('label',null,'sg-slot'),input=el('input');input.type='checkbox';input.value=String(q.numero);input.dataset.slot='true';input.disabled=q.aderencia==='lacuna';input.checked=proposed.numbers.includes(q.numero);
   label.append(input,el('span',q.numero+'. '+q.tema+' · '+(q.modulo??'sem módulo')+' · '+q.aderencia));section.append(label);
  }slots.append(section);
 }
 invalidate();
}
function invalidate(){configEpoch++;prepared=null;$('sg-plan').replaceChildren();$('sg-accept').checked=false;$('sg-accept-label').hidden=true;$('sg-start').disabled=true;}
function request(){return {profileId:profile.id,mode:$('sg-mode').value,numbers:[...$('sg-slots').querySelectorAll('input:checked')].map(x=>Number(x.value)),origin:$('sg-origin').value,durationMinutes:Number($('sg-duration').value),essay:profile.redacao?$('sg-essay').value:'nao_aplicavel'};}
function planView(built,check){
 const p=built.plan,box=$('sg-plan');box.replaceChildren(el('h3','Plano adaptado'),el('p',p.objectiveCount+' de '+p.officialObjectiveCount+' referências · '+p.durationMinutes+' minutos · origem '+p.origin));
 const ul=el('ul');p.blocks.forEach(b=>ul.append(el('li',b.name+': '+b.adapted+'/'+b.official)));box.append(ul);
 const omitted=el('details',null,'sg-block');omitted.open=true;omitted.append(el('summary','Omissões ('+p.omitted.length+')'));
 const list=el('ul');p.omitted.forEach(s=>list.append(el('li',s.number+'. '+s.topic+' — '+s.coverage)));omitted.append(list);box.append(omitted);
 const chosen=el('details',null,'sg-block');chosen.open=true;chosen.append(el('summary','Cotas e capacidade por módulo'));
 const a=el('ul');for(const c of check.capacity??[])a.append(el('li',c.moduleId+': '+c.required+' exigidas; '+c.available+' elegíveis ('+c.real+' reais, '+c.autoral+' autorais)'));chosen.append(a);
 const q=el('ul');for(const s of p.slots.filter(x=>x.coverage==='parcial'))q.append(el('li','Parcial: '+s.number+' — '+s.topic+' ('+s.moduleId+')'));chosen.append(q);box.append(chosen);
 if(p.essayReference)box.append(el('p','Redação: '+p.essay+'; sem correção oficial.'));
 for(const l of p.limitations)box.append(el('p',l,'journey-help'));
 if(!check.ok)box.append(el('p',errorText(check.code),'sg-notice'));
}
async function preflight(){
 if(busy)return;invalidate();const epoch=configEpoch,b=buildGenerationPlan(request());
 if(!b.ok){status(errorText(b.code));return;}
 busy=true;$('sg-check').disabled=true;status('Verificando questões e materiais disponíveis…');
 try{const c=await preflightGeneralSimulation(b.plan,{bank});if(epoch!==configEpoch)return;planView(b,c);if(c.ok){prepared=b;$('sg-accept-label').hidden=false;status('Disponibilidade confirmada. Confira e autorize a configuração.');}else status(errorText(c.code));}
 catch{status('Não foi possível verificar a disponibilidade.');}finally{busy=false;$('sg-check').disabled=false;}
}
function setView(exam){$('sg-exam').hidden=!exam;$('sg-config').hidden=exam;$('sg-saved-panel').hidden=exam;}
async function savedList(){
 const box=$('sg-saved');box.replaceChildren();
 const l=repo.list();if(!l.ok){box.append(el('p',errorText(l.code)));return;}
 if(!l.ids.length){box.append(el('p','Nenhum simulado salvo.'));return;}
 for(const id of l.ids){
  const r=await repo.load(id),row=el('div',null,'sg-saved-row'),p=r.selection?.plan;
  row.append(el('span',(p?.profileId??id)+' · '+(r.ok?(r.session.status==='entregue'?'Entregue':'Em andamento'):(r.code==='not-found'&&r.selection?'Seleção salva, ainda não iniciada':errorText(r.code)))));
  if(r.ok&&r.session.status==='entregue'){const c=await correctGeneralSimulation(r.selection,r.session,{bank});if(c.ok)row.append(el('span',c.result.total.correct+'/'+c.result.total.total+' acertos · '+c.result.total.blank+' em branco · '+pct(c.result.total.rate)+' · '+new Date(c.result.finishedAt).toLocaleString('pt-BR')));}
  if(r.ok||r.selection&&r.code==='not-found')row.append(button(r.ok?'Abrir simulado':'Iniciar seleção salva',async()=>{if(busy)return;busy=true;try{const x=r.ok?await repo.load(id):await repo.startSaved(id);if(x.ok){active=x;setView(true);renderExam();status('Sessão recuperada.');}else status(errorText(x.code));}finally{busy=false;}}));
  box.append(row);
 }
}
async function start(){
 if(busy||!prepared||!$('sg-accept').checked)return;
 const b=prepared,epoch=configEpoch;busy=true;$('sg-start').disabled=true;$('sg-check').disabled=true;for(const x of [...formIds.map($),...$('sg-slots').querySelectorAll('input'),$('sg-accept')])x.disabled=true;
 status('Sorteando e salvando a seleção…');
 try{const x=await repo.generateAndStart(b.plan,{accepted:true,approvalKey:b.approvalKey});if(x.ok){active=x;setView(true);renderExam();status('Simulado iniciado. Respostas salvas a cada ação.');}else{status(errorText(x.code));await savedList();}}
 catch{status('Falha na geração ou armazenamento. Nenhuma resposta foi registrada.');}
 finally{busy=false;$('sg-check').disabled=false;formIds.forEach(k=>$(k).disabled=false);$('sg-accept').disabled=false;for(const x of $('sg-slots').querySelectorAll('input'))x.disabled=profile.questoes.find(q=>q.numero===Number(x.value)).aderencia==='lacuna';if(epoch===configEpoch)$('sg-start').disabled=!prepared||!$('sg-accept').checked;}
}
function figure(img,root){
 const f=el('figure',null,'sg-image'),pic=el('img'),a=el('a','Ampliar imagem');pic.src=root+img.src;pic.alt=img.alt||'Imagem da questão';a.href=pic.src;a.target='_blank';a.rel='noopener noreferrer';f.append(pic);if(img.legenda)f.append(el('figcaption',img.legenda));f.append(a);return f;
}
function rich(block,node){
 if(Array.isArray(block.segmentos)){for(const s of block.segmentos){let n=el('span',s.texto);if(s.negrito){const x=el('strong');x.append(n);n=x;}if(s.italico){const x=el('em');x.append(n);n=x;}if(s.sublinhado){const x=el('u');x.append(n);n=x;}node.append(n);}}else node.textContent=block.texto??'';
}
function context(d){
 const b=d.textBase,box=el('details',null,'sg-block');box.open=true;box.append(el('summary','Texto-base completo'));
 if(b){if(b.titulo)box.append(el('h4',b.titulo));if(b.autor||b.fonte||b.data)box.append(el('p',[b.autor,b.fonte,b.data].filter(Boolean).join(' · ')));
  for(const x of b.blocos){if(x.tipo==='imagem'){box.append(figure(x,d.root));continue;}if(x.tipo==='tabela'){const wrap=el('div',null,'sg-table-wrap'),t=el('table'),head=el('thead'),tr=el('tr');x.cabecalho.forEach(v=>{const th=el('th',v);th.scope='col';tr.append(th);});head.append(tr);t.append(head);const body=el('tbody');for(const row of x.linhas){const tr=el('tr');row.forEach(v=>tr.append(el('td',v)));body.append(tr);}t.append(body);wrap.append(t);box.append(wrap);continue;}const n=el(x.tipo==='titulo'?'h4':x.tipo==='subtitulo'?'h5':x.tipo==='citacao'?'blockquote':'p',null,'sg-pre');if(x.linhaInicio!=null)n.append(el('strong','Linha '+x.linhaInicio+' '));const s=el('span');rich(x,s);n.append(s);box.append(n);}
 }else box.append(el('p',d.inlineText,'sg-pre'));return box;
}
function counts(){const s=active.session,n=active.selection.items.length,a=Object.keys(s.answers).length;return {a,n,blank:n-a,marked:s.marked.length};}
function clock(){if(!active)return;const n=Math.ceil(remainingMs(active.session)/1000);$('sg-clock').textContent=[Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');}
const pct=x=>x===null?'—':x.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
const labels={adm:'Administração e Direito Administrativo',pt:'Português e Redação Oficial',inf:'Informática',const:'Direito Constitucional',mat:'Matemática e Raciocínio Lógico'};
function resultTable(title,rows){
 const section=el('section');section.append(el('h3',title));const wrap=el('div',null,'sg-table-wrap'),t=el('table'),head=el('thead'),tr=el('tr');
 for(const h of ['Grupo','Total','Acertos','Erros','Em branco','Taxa']){const th=el('th',h);th.scope='col';tr.append(th);}head.append(tr);t.append(head);
 const body=el('tbody');for(const r of rows){const tr=el('tr'),th=el('th',labels[r.key]??r.key);th.scope='row';tr.append(th);for(const v of [r.total,r.correct,r.wrong,r.blank,pct(r.rate)])tr.append(el('td',String(v)));body.append(tr);}t.append(body);wrap.append(t);section.append(wrap);return section;
}
function field(box,label,value){if(value==null||value==='')return;const p=el('p',null,'sg-pre');p.append(el('strong',label+': '),document.createTextNode(typeof value==='string'?value:JSON.stringify(value)));box.append(p);}
function correctionCard(row,item){
 const q=bank.questions.get(row.questionId),d=questionDependencies(q),card=el('details',null,'sg-block');card.append(el('summary','Questão '+row.number+' — '+({correct:'Acerto',wrong:'Erro',blank:'Em branco'})[row.outcome]+' · '+row.moduleId));
 field(card,'Conteúdo',q.subtopicId);field(card,'Origem',item.origin);if(item.source)field(card,'Referência original',Object.values(item.source).filter(v=>v!=null).join(' · '));
 if(d.ok&&(d.textBase||d.inlineText))card.append(context(d));card.append(el('p',q.stem,'sg-pre'));
 const imgs=q.imagens??(q.imagemQuestao?[{src:q.imagemQuestao,alt:q.imagemAlt}]:[]);
 imgs.filter(x=>x.optionIndex===undefined).forEach(x=>card.append(figure(x,d.root)));
 for(const [pos,i] of item.optionOrder.entries()){
  const box=el('div',null,'sg-notice');box.append(el('strong',String.fromCharCode(65+pos)+') '+q.options[i]+(i===q.answer?' — correta':' — incorreta')+(i===row.answer?' · sua resposta':'')));
  imgs.filter(x=>x.optionIndex===i).forEach(x=>box.append(figure(x,d.root)));box.append(el('p',commentOrNotice(q,i),'sg-pre'));card.append(box);
 }
 field(card,'Gabarito original',originalAnswerLabel(q));for(const [label,key] of [['Fundamento','explanation'],['Conceito','concept'],['Pegadinha','trap'],['Exemplo','newExample'],['Dica','examTip'],['Desafio','challenge'],['Referências','references'],['Referências','referencias'],['Nota técnica','notaTecnica'],['Fonte','fonte']])field(card,label,q[key]);
 if(row.outcome!=='correct')card.append(el('p','Revisar o conteúdo '+(q.subtopicId??q.moduleId)+'. Consulte o fundamento e os comentários acima.'));
 return card;
}
async function showResult(x){
 const panel=$('sg-result');panel.hidden=false;panel.replaceChildren(el('p','Conferindo resultado…'));
 const c=await correctGeneralSimulation(x.selection,x.session,{bank});
 if(active?.selection.id!==x.selection.id||active.session.status!=='entregue')return;
 if(!c.ok){panel.replaceChildren(el('p','Correção bloqueada: '+errorText(c.code)));return;}
 const r=c.result,t=r.total;panel.replaceChildren(el('h2','Resultado do Simulado Geral'),el('p','Treino adaptado — sem pontuação ou classificação oficial.'),el('p',t.correct+' acertos · '+t.wrong+' erros · '+t.blank+' em branco · '+t.total+' questões'),el('p','Aproveitamento sobre a prova: '+pct(t.rate)+'; sobre respostas: '+pct(t.responseRate)),el('p','Tempo decorrido registrado: '+Math.floor(r.elapsedMs/60000)+' min '+Math.floor(r.elapsedMs%60000/1000)+' s (inclui interrupções).'));
 for(const [title,key] of [['Por disciplina','discipline'],['Por módulo','moduleId'],['Por dificuldade','difficulty'],['Por origem','origin']])panel.append(resultTable(title,groupResults(r.rows,key)));
 if(r.essay){panel.append(el('h3','Redação — sem nota oficial'),el('p',r.essay.text||'Sem texto entregue.','sg-pre'));}
 const notice=el('p','Integre uma vez ao progresso das disciplinas. Questões em branco não geram tentativas nem erros; 30 XP por prova com resposta, atribuídos à primeira disciplina respondida.','sg-notice'),msg=el('p');msg.id='sg-integration-status';msg.setAttribute('role','status');
 const integrate=button('Integrar resultado ao progresso',async()=>{if(busy)return;busy=true;integrate.disabled=true;msg.textContent='Conferindo integração…';try{const z=await resultRepo.integrate(r.id);msg.textContent=z.parts?((z.ok?'Integração concluída. ':'Integração parcial; tente novamente. ')+z.parts.map(p=>(labels[p.discipline]??p.discipline)+': '+({applied:'registrada','already-applied':'já registrada',pending:'pendente'})[p.status]+(p.reason?' ('+p.reason+')':'')).join(' · ')):errorText(z.code);}catch{msg.textContent='Integração não confirmada; tente novamente.';}finally{busy=false;integrate.disabled=false;}});
 panel.append(notice,integrate,msg,el('h3','Correção comentada'));r.rows.forEach((row,i)=>panel.append(correctionCard(row,x.selection.items[i])));
}

function renderExam(){
 const {session:s,selection:sel}=active,finished=s.status==='entregue',c=counts(),item=sel.items[s.cursor],q=bank.questions.get(item.questionId),d=questionDependencies(q);
 $('sg-exam-title').textContent=sel.plan.profileId+' — adaptado';$('sg-counts').textContent=c.a+'/'+c.n+' respondidas · '+c.blank+' em branco · '+c.marked+' marcadas';clock();
 const nav=$('sg-nav');nav.replaceChildren();sel.items.forEach((it,i)=>{const a=Object.hasOwn(s.answers,it.questionId),m=s.marked.includes(it.questionId),btn=button(String(i+1)+(a?' ✓':'')+(m?' ⚑':''),()=>act({type:'move',cursor:i}));btn.setAttribute('aria-label','Questão '+(i+1)+(a?', respondida':', em branco')+(m?', marcada':''));btn.setAttribute('aria-current',String(i===s.cursor));btn.disabled=finished;nav.append(btn);});
 const box=$('sg-question');box.replaceChildren(el('p','Questão '+(s.cursor+1)+' de '+c.n+' · '+sel.plan.blocks[item.block].name+' · '+item.moduleId+' · '+item.origin));
 if(item.source)box.append(el('p',Object.values(item.source).filter(v=>v!=null).join(' · '),'journey-help'));
 if(!d.ok){box.append(el('p','Material indisponível.'));return;}
 if(d.textBase||d.inlineText)box.append(context(d));
 box.append(el('h3',q.stem));const images=q.imagens??(q.imagemQuestao?[{src:q.imagemQuestao,alt:q.imagemAlt}]:[]);
 images.filter(x=>x.optionIndex===undefined).forEach(x=>box.append(figure(x,d.root)));
 const choices=el('div');choices.setAttribute('role','group');choices.setAttribute('aria-label','Alternativas');
 for(const [pos,i] of item.optionOrder.entries()){const label=el('label',null,'sg-answer'),input=el('input');input.type='radio';input.name='sg-answer';input.value=String(i);input.checked=s.answers[item.questionId]===i;input.disabled=finished;input.addEventListener('change',()=>act({type:'answer',id:item.questionId,choice:i}));const content=el('div',String.fromCharCode(65+pos)+') '+q.options[i]);images.filter(x=>x.optionIndex===i).forEach(x=>content.append(figure(x,d.root)));label.append(input,content);choices.append(label);}box.append(choices);
 $('sg-prev').disabled=finished||s.cursor===0;$('sg-next').disabled=finished||s.cursor===c.n-1;$('sg-mark').disabled=finished;$('sg-clear-answer').disabled=finished||!Object.hasOwn(s.answers,item.questionId);$('sg-mark').textContent=s.marked.includes(item.questionId)?'Remover marcação':'Marcar para revisar';
 $('sg-essay-area').hidden=sel.plan.essay!=='separada';if(sel.plan.essay==='separada'){const e=sel.plan.essayReference;$('sg-essay-topic').textContent=e.tema+' · '+e.tipo+' · '+e.minLinhas+' a '+e.maxLinhas+' linhas · mínimo '+e.minArgumentos+' argumentos.';if(document.activeElement!==$('sg-essay-text')||finished)$('sg-essay-text').value=s.essay;$('sg-essay-text').disabled=finished;}
 $('sg-deliver').disabled=finished;$('sg-confirm').hidden=true;$('sg-finished').hidden=!finished;if(finished){$('sg-finished').textContent='Entregue '+(s.finishReason==='prazo'?'por término do prazo':'por confirmação')+'. '+c.a+' respostas e '+c.blank+' em branco.';void showResult(active);}else{$('sg-result').hidden=true;$('sg-result').replaceChildren();}
}
async function refreshActive(){
 if(!active||busy)return;busy=true;
 try{const x=await repo.load(active.selection.id);if(x.ok){const changed=x.session.revision!==active.session.revision;active=x;if(changed){$('sg-essay-text').value=x.session.essay;renderExam();status('Sessão atualizada a partir do armazenamento.');}}else{status(errorText(x.code));active=null;setView(false);await savedList();}}
 finally{busy=false;}
}
async function act(command){
 if(!active)return;if(busy){if(command.type==='essay')essayPending=command;else status('Aguarde a gravação anterior e tente novamente.');return;}
 busy=true;const id=active.selection.id,rev=active.session.revision;
 try{const x=await repo.update(id,rev,command);if(x.ok){active=x;if(command.type!=='essay'||x.session.status==='entregue')renderExam();status(x.session.status==='entregue'?'Entrega salva.':'Alteração salva.');}
 else{status(errorText(x.code));essayPending=null;const y=await repo.load(id);if(y.ok){active=y;$('sg-essay-text').value=y.session.essay;renderExam();}else{active=null;setView(false);await savedList();}}}
 catch{status('Não foi possível confirmar a gravação.');}
 finally{busy=false;if(essayPending){const n=essayPending;essayPending=null;void act(n);}else if(pending){pending=false;void refreshActive();}}
}
$('sg-profile').addEventListener('change',showProfile);
for(const k of formIds.slice(1))$(k).addEventListener('change',invalidate);
$('sg-duration').addEventListener('input',invalidate);$('sg-slots').addEventListener('change',invalidate);
$('sg-check').addEventListener('click',preflight);$('sg-accept').addEventListener('change',()=>{$('sg-start').disabled=!prepared||!$('sg-accept').checked;});$('sg-start').addEventListener('click',start);
$('sg-prev').addEventListener('click',()=>act({type:'move',cursor:active.session.cursor-1}));$('sg-next').addEventListener('click',()=>act({type:'move',cursor:active.session.cursor+1}));$('sg-mark').addEventListener('click',()=>act({type:'mark',id:active.selection.items[active.session.cursor].questionId}));$('sg-clear-answer').addEventListener('click',()=>act({type:'clear',id:active.selection.items[active.session.cursor].questionId}));
$('sg-essay-text').addEventListener('input',()=>act({type:'essay',text:$('sg-essay-text').value}));
$('sg-deliver').addEventListener('click',()=>{const c=counts();$('sg-confirm-text').textContent=c.a+' respondidas, '+c.blank+' em branco. A entrega não pode ser desfeita.';$('sg-confirm').hidden=false;$('sg-confirm-yes').focus();});
$('sg-confirm-no').addEventListener('click',()=>{$('sg-confirm').hidden=true;$('sg-deliver').focus();});$('sg-confirm-yes').addEventListener('click',()=>act({type:'finish',confirmed:true}));
$('sg-leave').addEventListener('click',async()=>{if(busy)return;active=null;setView(false);await savedList();status('Tempo continua correndo nas sessões não entregues.');});
window.addEventListener('storage',e=>{if(e.key===null||e.key?.startsWith(SESSION_PREFIX)||e.key?.startsWith(SELECTION_PREFIX)){if(active){if(busy)pending=true;else void refreshActive();}else if(!busy)void savedList();}});
window.addEventListener('focus',()=>{if(active&&!busy)void refreshActive();});
window.setInterval(()=>{if(!active)return;clock();if(active.session.status==='em_andamento'&&remainingMs(active.session)===0&&!busy)void act({type:'tick'});},500);
try{storage=window.localStorage;if(!navigator.locks?.request)throw Error('lock-unavailable');bank=await loadExamBank();const lock=(name,fn)=>navigator.locks.request(name,{mode:'exclusive'},fn);repo=createSessionRepository({storage,bank,lock});resultRepo=createGeneralResultRepository({storage,sessionRepository:repo,bank,lock});for(const p of profiles)$('sg-profile').append(new Option(p.banca+' — '+p.orgao+' '+p.ano,p.id));showProfile();setView(false);await savedList();status('Selecione um perfil e configure a duração de treino.');}catch(e){status(e.message==='lock-unavailable'?errorText('lock-unavailable'):'Banco ou armazenamento indisponível. Nenhum dado foi alterado.');}
