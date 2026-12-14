/** Cliente OAuth público; nenhum segredo, token persistido ou atualização de arquivos anteriores. */
import {FORMAT,MAX_BYTES,readBackup} from './general-backup.js';
export const CLIENT_ID="790773011179-asqekk0d7v06vusutktnp8pvdonl06m4.apps.googleusercontent.com";
const scope='https://www.googleapis.com/auth/drive.file', api='https://www.googleapis.com/drive/v3/files', upload='https://www.googleapis.com/upload/drive/v3/files';
const marker='estudo-integrado-geral-v1', folderName='ESTUDO-INTEGRADO - Backups Gerais', folderMime='application/vnd.google-apps.folder', mime='application/json', fields='id,name,mimeType,parents,appProperties,trashed,size,createdTime';
let token=null,expires=0;
export const connected=()=>!!token&&Date.now()<expires-30000;
export function disconnect(){token=null;expires=0;}
export function connect(){return new Promise((resolve,reject)=>{const oauth=window.google?.accounts?.oauth2;if(!oauth?.initTokenClient)return reject(Error('Login Google ainda não carregado.'));oauth.initTokenClient({client_id:CLIENT_ID,scope,include_granted_scopes:false,callback:r=>{if(r.error||!r.access_token||!oauth.hasGrantedAllScopes(r,scope)||!(Number(r.expires_in)>30)){disconnect();reject(Error(r.error||'Permissão não concedida.'));return;}token=r.access_token;expires=Date.now()+Number(r.expires_in)*1000;resolve();},error_callback:r=>reject(Error(r.type||'Login cancelado.'))}).requestAccessToken({prompt:'select_account'});});}
async function call(url,options={},format='json'){
 if(!connected())throw Error('Conecte novamente sua conta Google.');
 const res=await fetch(url,{...options,headers:{Authorization:'Bearer '+token,...options.headers},cache:'no-store'});
 if(!res.ok){if(res.status===401)disconnect();let detail='';try{detail=(await res.json()).error?.message||'';}catch{}throw Error('Google Drive HTTP '+res.status+': '+detail);}
 return format==='text'?res.text():res.json();
}
const owned=(x,type,parent)=>!!x?.id&&x.trashed!==true&&x.mimeType===type&&x.appProperties?.appId===marker&&(!parent||x.parents?.includes(parent));
async function list(q){const out=[];let pageToken;do{const p=new URLSearchParams({q,fields:'nextPageToken,files('+fields+')',pageSize:'100',spaces:'drive',...(pageToken?{pageToken}:{})});const r=await call(api+'?'+p);if(!Array.isArray(r.files))throw Error('Resposta do Drive inválida.');out.push(...r.files);pageToken=r.nextPageToken;if(out.length>10000)throw Error('Excesso de arquivos; operação bloqueada.');}while(pageToken);return out;}
const tag="appProperties has { key='appId' and value='"+marker+"' }";
async function folder(create=false){
 const rows=await list("trashed=false and mimeType='"+folderMime+"' and name='"+folderName+"' and "+tag);
 if(rows.length>1||rows.some(r=>!owned(r,folderMime)))throw Error('Pastas gerais ambíguas; operação bloqueada.');
 if(rows.length||!create)return rows[0]||null;
 const made=await call(api+'?fields='+fields,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:folderName,mimeType:folderMime,appProperties:{appId:marker}})});
 if(!owned(made,folderMime))throw Error('Pasta criada sem identidade confirmada.');
 return made;
}
export async function backups(){const f=await folder();if(!f)return [];return (await list("'"+f.id+"' in parents and trashed=false and mimeType='"+mime+"' and "+tag)).filter(x=>owned(x,mime,f.id)&&/^ESTUDO-INTEGRADO-geral-.*\.json$/.test(x.name)).sort((a,b)=>String(b.createdTime).localeCompare(String(a.createdTime)));}
export async function downloadBackup(id){const f=await folder();if(!f)throw Error('Nenhuma pasta de backup encontrada.');
 const m=await call(api+'/'+encodeURIComponent(id)+'?fields='+fields);
 if(!owned(m,mime,f.id)||!/^ESTUDO-INTEGRADO-geral-.*\.json$/.test(m.name)||Number(m.size)>MAX_BYTES)throw Error('Arquivo não pertence ao backup geral ou excede o limite.');
 const raw=await call(api+'/'+encodeURIComponent(id)+'?alt=media',{},'text');return readBackup(raw);
}
export async function saveBackup(raw){
 const checked=await readBackup(raw);if(checked.summary.disciplines===0&&checked.summary.selections===0)throw Error('Nenhum progresso de estudo para enviar.');
 const f=await folder(true),name='ESTUDO-INTEGRADO-geral-'+checked.payload.createdAt.replace(/[:.]/g,'-')+'-'+crypto.randomUUID()+'.json';
 const boundary='estudo'+crypto.randomUUID().replaceAll('-','');
 const meta={name,mimeType:mime,parents:[f.id],appProperties:{appId:marker},description:FORMAT};
 const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',raw,'\r\n--'+boundary+'--\r\n']);
 const created=await call(upload+'?uploadType=multipart&fields='+fields,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body});
 if(!owned(created,mime,f.id)||created.name!==name)throw Error('Identidade do arquivo enviado não confirmada.');
 const verified=await downloadBackup(created.id);
 if(verified.raw!==raw)throw Error('Arquivo criado, mas conferência de conteúdo falhou. Os backups anteriores não foram alterados.');
 return created;
}
