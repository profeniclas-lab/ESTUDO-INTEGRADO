import {snapshot,readBackup,restore,MAX_BYTES} from './general-backup.js';
import * as drive from './general-drive.js';
const $=id=>document.getElementById(id),show=s=>{$('status').textContent=s;};
try{if(localStorage.getItem('estudoIntegrado.ui.theme')==='dark')document.body.classList.add('dark');}catch{}
let busy=false,gisReady=false;
function update(){const c=drive.connected();$('connect').disabled=busy||!gisReady||c;$('disconnect').disabled=busy||!c;$('save').disabled=busy||!c;$('list').disabled=busy||!c;$('versions').disabled=busy||!c;$('restore').disabled=busy||!c||!$('versions').value;$('export').disabled=busy;$('import').disabled=busy;}
async function run(fn){if(busy)return;busy=true;update();try{await fn();}catch(e){show('Operação não concluída: '+e.message);}finally{busy=false;update();}}
function download(raw,prefix){const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=prefix+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
const describe=b=>b.summary.disciplines+' de 5 disciplinas com registros; '+b.summary.xp+' XP; '+b.summary.selections+' seleções e '+b.summary.sessions+' sessões gerais.';
async function refresh(){const rows=await drive.backups();$('versions').replaceChildren(new Option(rows.length?'Selecione uma versão':'Nenhum backup encontrado',''));for(const r of rows){const label=new Date(r.createdTime).toLocaleString('pt-BR')+' · '+r.name;$('versions').append(new Option(label,r.id));}show(rows.length+' backup(s) geral(is) disponíveis.');}
async function recover(b){
 show('Backup validado: '+describe(b)+' Criando cópia do estado atual…');
 const before=await snapshot(localStorage);
 if(!confirm('Restaurar backup de '+new Date(b.payload.createdAt).toLocaleString('pt-BR')+'?\n'+describe(b)+'\nESTE APARELHO: '+describe(before)+'\nA operação substitui os registros das cinco disciplinas e simulados, inclusive dados ausentes na versão escolhida. NÃO há mesclagem. Feche as outras abas.')){show('Restauração cancelada.');return;}
 download(before.raw,'ESTUDO-INTEGRADO-antes-de-restaurar');
 if(!confirm('Confira se o arquivo JSON anterior foi baixado e está guardado. Você confirma substituir o progresso deste navegador?')){show('Restauração cancelada. Cópia anterior solicitada.');return;}
 const result=await restore(localStorage,b.raw,before.raw);show('Restauração concluída e conferida. '+result.changed+' registros alterados. Volte à plataforma para conferir o progresso. Preserve o JSON anterior.');
}
$('connect').onclick=()=>run(async()=>{await drive.connect();show('Conta Google autorizada.');await refresh();});
$('disconnect').onclick=()=>{drive.disconnect();$('versions').replaceChildren(new Option('Conta desconectada',''));show('Conta desconectada. Nenhum progresso alterado.');update();};
$('list').onclick=()=>run(refresh);$('versions').onchange=update;
$('save').onclick=()=>run(async()=>{show('Validando todas as disciplinas e simulados…');const b=await snapshot(localStorage);if(!confirm('Criar novo backup geral no Google Drive?\n'+describe(b)))return show('Envio cancelado.');show('Enviando e conferindo…');const f=await drive.saveBackup(b.raw);await refresh();$('versions').value=f.id;show('Backup salvo e conferido no Google Drive. '+describe(b)+' Nenhum backup anterior foi substituído.');});
$('restore').onclick=()=>run(async()=>{show('Baixando e validando versão selecionada…');await recover(await drive.downloadBackup($('versions').value));});
$('export').onclick=()=>run(async()=>{const b=await snapshot(localStorage);download(b.raw,'ESTUDO-INTEGRADO-geral');show('Download solicitado. '+describe(b));});
$('import').onclick=()=>$('file').click();
$('file').onchange=()=>{const f=$('file').files[0];$('file').value='';if(!f)return;run(async()=>{if(f.size>MAX_BYTES)throw Error('Arquivo excede 20 MB.');await recover(await readBackup(await f.text()));});};
const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.onload=()=>{gisReady=!!window.google?.accounts?.oauth2?.initTokenClient;show(gisReady?'Pronto para conectar sua conta Google.':'Login Google indisponível; backup local disponível.');update();};script.onerror=()=>show('Não foi possível carregar login Google. Backup local disponível.');document.head.append(script);update();
