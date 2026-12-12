import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
// Autorização EXATA e auditável para 3A.1/3A.2. Nenhum prefixo aberto.
// Se o shell evoluir, versionar uma autorização específica e testes adicionais.
export const BASE_3A = '668e0f6eb49acc918510a50d324bf1a28b33ff92';
// Autorização adicional explícita da entrega 3A.3 (checkpoint c4091c65986cf474722d04d3dbc4cfb5093d5f9a).
// 3A.4: autorização exata adicional, checkpoint ebf5416cd911562bf79bfa86e682c34e58ec2f30.
// 3A.5: autorização exata, checkpoint 5ad86a98301d739587767f263152bbf76b733f8b.
// 3A.6: autorização exata, checkpoint 775b64a596a4b0f84a4d3b842c8f39f298a2e35b.
// 3A.7: autorização exata, checkpoint 3e44232b5c838179ff9f80bbdcd68a8dedc261cc.
// 3A.8: autorização exata, checkpoint f68b490222d6e1f82b3945008025a790bc1b125d.
// 3A.9: autorização exata, checkpoint 7c76aef9ff71d78ded95e1799d11e663b8781963.
export const SHELL_3A = Object.freeze({
  "index.html": "81a1cc4d5391e0ffc5b9684161ef31a4cadd8623",
  "disciplinas/pt/index.html": "d3c1fc196fd4ec7560d12b91167201a5286b1d0c",
  "disciplinas/inf/index.html": "4495e15b412dc5e6a021786e853d5ce1d968da97",
  "disciplinas/const/index.html": "b8e4123d5b0f42be599bd75b343e2516424f171f",
  "disciplinas/mat/index.html": "6244c5d6398a494ec63e8e2c8fd70e3dfd2a6396",
  "css/shell-fase-3a.css": "dcb71a9cbb0b742db68d9fcc0aff087bbefda681",
  "js/integrado/global-progress.js": "afcd8931d5d151ecdf43dd315ebd52f448f90f5c",
  "js/integrado/global-xp-header.js": "80f4d877410904237ff4d463da47f45f9dfa3de0",
  "js/features/study-context-ui.js": "519286f2278a308be5fa10993a21f3bf08acb6ce",
  "jornada-geral.html": "1127d887af5421f4d7a4e613d8b469efafad02d1",
  "css/jornada-geral.css": "58b6b67a8dabb1c3930bd6dcb69223099aea337e",
  "js/integrado/global-journey.js": "68d669f37400af694ce13e954850c0d478a90935",
  "js/integrado/global-journey-page.js": "e7286ab75cee79f37092f44a9747481000b6e5fe",
  "README.md": "fb16d6b5ba0d2b07646e6c35d648a4521aba1bc7",
  "js/integrado/global-statistics.js": "361eddd5e5accbeca740973b30eb5faafa43d483",
  "estatisticas-gerais.html": "0b348f039099414ba1f6632357de4eb757bb6bf7",
  "css/estatisticas-gerais.css": "7cf5565ac43531e446a1029e45c908eb755cadf4",
  "js/integrado/global-statistics-page.js": "4512ede011331e0c56e400bd347cc241fd6bf5c7",
  "js/integrado/exam-profiles.js": "bc82a29dbd5d4db01b9c2bd55816837d0f8df123",
  "js/integrado/exam-profile-coverage.js": "f0243c28e54b774d66fd8f3bb0f57aad1516d0fd",
  "js/integrado/general-simulation-generator.js": "84b5444cdba605c19f24804b0040f38565d5b2bd",
  "js/integrado/general-simulation-session.js": "3ab0770d3b7af18f62e112187aecc715c2060913",
  "simulados-gerais.html": "ad8861eca3bc8d68eeff262f78e534d4b7fda58e",
  "css/simulados-gerais.css": "85e38524057e84870e208c9ec2540252555bd66a",
  "js/integrado/general-simulation-page.js": "a2cd0b3e880e67871b03db8396152bfb3e980be0",
  "js/integrado/general-simulation-results.js": "e309ba7cb42f0a143baace43110441e126028130"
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
