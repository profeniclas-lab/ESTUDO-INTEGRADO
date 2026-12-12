/** 3A.10 — o mesmo lock protege gravação individual, restauração e integração geral.
 * O contrato síncrono legado continua disponível para fixtures de diagnóstico.
 * Caminhos de uso real passam por esta fronteira. Sem fallback inseguro. */
export const PROGRESS_WRITE_LOCK='estudoIntegrado.generalSimulation.integration.v1';
export async function withProgressWriteLock(action,locks=globalThis.navigator?.locks){
 if(typeof locks?.request!=='function')return {ok:false,blocked:true,message:'Gravação protegida requer Web Locks (HTTPS ou localhost). Preserve os dados e use um navegador compatível.'};
 try{return await locks.request(PROGRESS_WRITE_LOCK,{mode:'exclusive'},()=>action());}
 catch(error){return {ok:false,blocked:true,message:'Não foi possível concluir a gravação protegida.',error};}
}
