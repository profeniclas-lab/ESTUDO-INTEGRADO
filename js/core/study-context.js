/** Preferência de navegação independente: nunca lê ou escreve progresso pedagógico. */
import { DEFAULT_CONTEXT, normalizeContext, getContext } from '../config/disciplines.js';
export const CONTEXT_KEY='estudoIntegrado.ui.discipline';
export function readContext(storage){
 try{return normalizeContext((storage??globalThis.window?.localStorage)?.getItem(CONTEXT_KEY));}
 catch{return DEFAULT_CONTEXT;}
}
export function saveContext(id,storage){
 const value=normalizeContext(id);
 try{(storage??globalThis.window?.localStorage)?.setItem(CONTEXT_KEY,value);}catch{/* sessão continua em memória */}
 return value;
}
export const SYSTEM_ROUTES=Object.freeze(['configuracoes','sobre']);
export function contextAllowsStudy(id,route){
 return SYSTEM_ROUTES.includes(route)||getContext(id).ready;
}
