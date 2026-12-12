import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
// Autorização EXATA e auditável para 3A.1/3A.2. Nenhum prefixo aberto.
// Se o shell evoluir, versionar uma autorização específica e testes adicionais.
export const BASE_3A = '668e0f6eb49acc918510a50d324bf1a28b33ff92';
// Autorização adicional explícita da entrega 3A.3 (checkpoint c4091c65986cf474722d04d3dbc4cfb5093d5f9a).
export const SHELL_3A = Object.freeze({
  "index.html": "860438c7ada65d88b427053ea61026332434d6be",
  "disciplinas/pt/index.html": "2505f1963eb02b59aa583033b2ed78eaa4b38988",
  "disciplinas/inf/index.html": "8d72b47dc6ed99152288a54a411d53b960e5762b",
  "disciplinas/const/index.html": "b07b5732913246d889a3e5f188197efbcbd25489",
  "disciplinas/mat/index.html": "c2ac10d6d58128e29cfa14d5cc5e4fa9b4dca1fa",
  "css/shell-fase-3a.css": "56b55f98b858a3017d791a8e3c38c723e55456cf",
  "js/integrado/global-progress.js": "afcd8931d5d151ecdf43dd315ebd52f448f90f5c",
  "js/integrado/global-xp-header.js": "8a002d2a780b64b14a21d9423d7e1f0232be0727"
});
export function isAuthorizedShell3A(path) {
  if (!Object.hasOwn(SHELL_3A,path)) return false;
  const actual=execFileSync('git',['hash-object','--',path],{encoding:'utf8'}).trim();
  assert.equal(actual,SHELL_3A[path],'Shell 3A fora da autorização: '+path);
  return true;
}
export function verifyShell3A() {
  for(const path of Object.keys(SHELL_3A)) assert.ok(isAuthorizedShell3A(path));
}
