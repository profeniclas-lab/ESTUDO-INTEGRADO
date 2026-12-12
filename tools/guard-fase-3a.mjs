import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
// Autorização EXATA e auditável para 3A.1/3A.2. Nenhum prefixo aberto.
// Se o shell evoluir, versionar uma autorização específica e testes adicionais.
export const BASE_3A = '668e0f6eb49acc918510a50d324bf1a28b33ff92';
export const SHELL_3A = Object.freeze({
  "index.html": "e11057cb03eb872788d797a60c4f2916312ce78d",
  "disciplinas/pt/index.html": "c7ebea7be7e5b6aabe6986d3bf78734b3029f4ea",
  "disciplinas/inf/index.html": "9f73d5b0ecb6a5189d004f1bdf21b10e9d3e1997",
  "disciplinas/const/index.html": "8727d513fcd3f585e37b21665127c04a75018fd0",
  "disciplinas/mat/index.html": "a53d2e7050c0a71a4b6a5e3e7aad0ddd046ed354",
  "css/shell-fase-3a.css": "a8f7edcaa200ebabf4760a72c0477cfb9e9156f5"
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
