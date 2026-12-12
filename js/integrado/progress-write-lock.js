/** 3A.10 — o mesmo lock protege gravação individual, restauração e integração geral.
 * O contrato síncrono legado continua disponível para fixtures de diagnóstico.
 * Caminhos de uso real passam por esta fronteira. Sem fallback inseguro. */
export const PROGRESS_WRITE_LOCK='estudoIntegrado.generalSimulation.integration.v1';
export async function withProgressWriteLock(action,locks=globalThis.navigator?.locks){
 if(typeof locks?.request!=='function')return {ok:false,blocked:true,message:'Gravação protegida requer Web Locks (HTTPS ou localhost). Preserve os dados e use um navegador compatível.'};
 try{return await locks.request(PROGRESS_WRITE_LOCK,{mode:'exclusive'},()=>action());}
 catch(error){return {ok:false,blocked:true,message:'Não foi possível concluir a gravação protegida.',error};}
}

/** Reflect the pending write in native controls instead of silently eating
 * clicks/change events on an apparently enabled form. Restore only controls
 * that were enabled on entry. Keep the existing capture guard as defense
 * against synthetic events, and never release the storage lock early. */
export function beginProgressWriteUI(doc){
 const controls=[...doc.querySelectorAll('button,input,select,textarea,fieldset')].filter(el=>!el.disabled);
 for(const el of controls)el.disabled=true;
 const main=doc.getElementById('main'),prior=main?.getAttribute('aria-busy');
 main?.setAttribute('aria-busy','true');
 const status=doc.createElement('p');status.setAttribute('role','status');status.textContent='Salvando progresso… Aguarde a conclusão da gravação.';
 status.style.cssText='position:fixed;bottom:12px;right:12px;max-width:calc(100vw - 24px);z-index:1000;background:#3f326d;color:white;border-radius:8px;padding:10px;pointer-events:none';
 doc.body.append(status);
 return ()=>{for(const el of controls)el.disabled=false;if(main){if(prior===null)main.removeAttribute('aria-busy');else main.setAttribute('aria-busy',prior);}status.remove();};
}
