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
// 3A.10: autorização exata de concorrência, checkpoint 8ce9812354d70863c01b8f74d3cbb208bdb169f9.
// AUT-005: autorização exata apenas para compatibilidade de snapshots editoriais; base ea05e8137660f2ba13e6359593e1bc9e32bf2217.
// Backup geral: autorização específica, sem alterar o banco e os motores.
// Atalho lateral: autorização exata para os cinco HTMLs, base 4378be7e68d9f3a646962c5ab32971b0cf91cf08.
// Encerramento AUT: compatibilidade exata para correções residuais, base 5bc4a1aac4b92913fe0f7e2a30729beb3b571273.
export const SHELL_3A = Object.freeze({
  "js/integrado/general-backup.js": "605031ac2bc447c0bf74ffdd55c2112ae33a3866",
  "js/integrado/general-drive.js": "cf4a650b4fb953bff5de3ad0ea98317b2d58f4e0",
  "js/integrado/general-backup-page.js": "8f3575dd2c0480b46df5bab76344778afe32e2c0",
  "backup-geral.html": "558d5c8591eeebef6834eee623fccb054da7cbe4",
  "index.html": "0ec624489ed2529258852f3f6970e8527169618d",
  "disciplinas/pt/index.html": "708a46936ae1cfbefde4b92363eed86dea9f3c18",
  "disciplinas/inf/index.html": "53c9f00f87b3b47dbded07b1707e1404fbbbcf86",
  "disciplinas/const/index.html": "f45fa9bed79c506e9469eb13be05c413d4af7c71",
  "disciplinas/mat/index.html": "fb761a51c374fe0b07601b387eb7bbdfe0e72bd2",
  "css/shell-fase-3a.css": "dcb71a9cbb0b742db68d9fcc0aff087bbefda681",
  "js/integrado/global-progress.js": "afcd8931d5d151ecdf43dd315ebd52f448f90f5c",
  "js/integrado/global-xp-header.js": "80f4d877410904237ff4d463da47f45f9dfa3de0",
  "js/features/study-context-ui.js": "519286f2278a308be5fa10993a21f3bf08acb6ce",
  "jornada-geral.html": "32ed4b60fcdec3c3d92f2eb365d5380ae309f2a4",
  "css/jornada-geral.css": "58b6b67a8dabb1c3930bd6dcb69223099aea337e",
  "js/integrado/global-journey.js": "68d669f37400af694ce13e954850c0d478a90935",
  "js/integrado/global-journey-page.js": "e7286ab75cee79f37092f44a9747481000b6e5fe",
  "README.md": "fb16d6b5ba0d2b07646e6c35d648a4521aba1bc7",
  "js/integrado/global-statistics.js": "361eddd5e5accbeca740973b30eb5faafa43d483",
  "estatisticas-gerais.html": "0b348f039099414ba1f6632357de4eb757bb6bf7",
  "css/estatisticas-gerais.css": "7cf5565ac43531e446a1029e45c908eb755cadf4",
  "js/integrado/global-statistics-page.js": "4512ede011331e0c56e400bd347cc241fd6bf5c7",
  "js/integrado/exam-profiles.js": "bc82a29dbd5d4db01b9c2bd55816837d0f8df123",
  "js/integrado/exam-profile-coverage.js": "a59dfc5e05b7ba6d91d066862223af728c60adf3",
  "js/integrado/general-simulation-generator.js": "96e3c8c60baf8550b8f13608f2abc43072e874d3",
  "js/integrado/general-simulation-session.js": "3ab0770d3b7af18f62e112187aecc715c2060913",
  "simulados-gerais.html": "ad8861eca3bc8d68eeff262f78e534d4b7fda58e",
  "css/simulados-gerais.css": "85e38524057e84870e208c9ec2540252555bd66a",
  "js/integrado/general-simulation-page.js": "a2cd0b3e880e67871b03db8396152bfb3e980be0",
  "js/integrado/general-simulation-results.js": "f8096c8ef41b15c13486cdd339359b9659ba04c7",
  "js/integrado/progress-write-lock.js": "148ce577fa199cf90b81e04a14ebd7304254916d",
  "js/app.js": "3de76abe5984a1ebdd8b41cb283aa65eaf2c6585",
  "js/core/backup-controls.js": "ea154cf5e4862c4025ffc2611b199fa531aca961",
  "js/core/google-drive-backup.js": "4d4fbc079ec23fafdfab81148d2be2d25edc1e87",
  "disciplinas/pt/js/app.js": "0afede35dd39858fa1efdeb40a36ad3c7e344472",
  "disciplinas/pt/js/core/backup-controls.js": "e60b79b68e175c60f761d54804a3626462c6b778",
  "disciplinas/pt/js/core/google-drive-backup.js": "f1d23bdf238c3d0f1dd72331db436265fd1ee212",
  "disciplinas/inf/js/app.js": "85af3ba3760a231e1a49b10ec1a63b3ac6d5b438",
  "disciplinas/inf/js/core/backup-controls.js": "e60b79b68e175c60f761d54804a3626462c6b778",
  "disciplinas/inf/js/core/google-drive-backup.js": "bbe7cbdcffc74f9a4f3fc6db5fd92b1ec4aa60d3",
  "disciplinas/const/js/app.js": "0627d9cdd6a599d388415023c3b0e2aa121a4e5f",
  "disciplinas/const/js/core/backup-controls.js": "e60b79b68e175c60f761d54804a3626462c6b778",
  "disciplinas/const/js/core/google-drive-backup.js": "52ff2195dc1cc51b43ba1c4a9c2414b99716dbf6",
  "disciplinas/mat/js/app.js": "3dd05d94f20f25504ec07b7defdbca6fe5ce252e",
  "disciplinas/mat/js/core/backup-controls.js": "e60b79b68e175c60f761d54804a3626462c6b778",
  "disciplinas/mat/js/core/google-drive-backup.js": "71b1e684af5b7a17280920e84bb7f769aafec96f"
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
