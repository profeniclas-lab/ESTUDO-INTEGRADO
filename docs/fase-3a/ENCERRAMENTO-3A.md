# Fase 3A.10 — Auditoria cumulativa e encerramento condicionado
Base 3A.9 8ce9812354d70863c01b8f74d3cbb208bdb169f9; CI 157/158 aprovados. Base funcional original 668e0f6eb49acc918510a50d324bf1a28b33ff92. Este documento não certifica CI que ainda não tenha concluído: a execução da branch, publicação e CI da main são evidências obrigatórias externas.
## Matriz de verificação
| Etapa | Evidência versionada/critério |
|---|---|
| 3A.1/2 | Planejamento, hashes, cinco shells, scroll e tema, histórico c4091c6 |
| 3A.3 | XP real, leitura de snapshots, validação, teste histórico ebf5416 |
| 3A.4 | Jornada, dias/níveis/conquistas, histórico 5ad86a9 |
| 3A.5 | Estatísticas, denominadores, históricos, teste 775b64a |
| 3A.6 | Quatro cadernos, 195 objetivas, uma redação, catálogo 3e44232 |
| 3A.7 | Cotas, seleção imutável, mídia, origem, autorização, teste f68b490 |
| 3A.8 | Prazo e retomada, respostas, redação, abas, teste 7c76aef |
| 3A.9 | Correção, branco separado, XP único, recibos e recuperação, teste 8ce9812 |
| 3A.10 | Auditoria de dados e concorrência entre escritores, testes novos e anteriores |
## Correção comprovada
3A.9 usava lock apenas nas integrações gerais. Unificar a fronteira de gravação nos cinco apps e nos fluxos de restauração local/Drive, com mesmo nome de lock; preservar funções síncronas e diagnósticos anteriores. Os handlers bloqueiam nova ação enquanto a escrita aguarda. O guard otimista original continua dentro do lock, e bloqueia snapshot obsoleto. Sem Web Locks (HTTPS/localhost) a gravação por esses fluxos falha fechada, com aviso. Não há atomicidade entre cinco chaves; recibos permitem recuperar parcialmente. Abas carregadas de versão anterior, scripts externos ou alterações diretas não cooperam; recarregar todas as abas antes de usar versão nova. Não há garantia contra restauração manual de snapshots antigos de todas as chaves. O backup individual inclui recibos de sua disciplina, mas não inclui seleção/sessão geral, que continuam locais; não prometer recuperação integral das provas após limpeza do navegador.
## Integridade e limites
Verificar dados e recursos contra base congelada, 5.547 ativas (1.163 reais, 3.397 autorais anteriores, 987 novas 2F), 141 módulos, 761 subtópicos, 73 lotes 2F, 53 arquivadas e 4 estudo exclusivo preservados conforme auditoria 2F. Não alterar planos, registros de entregas, conteúdos, questões, testes históricos. O mérito pedagógico das 1.509 questões AUT pendentes e auditoria semântica de 2F permanecem fora do escopo. Quatro perfis fiéis bloqueados, dados documentais insuficientes; adaptados são treino por módulo, sem nota oficial. Redação sem nota. Tempo é decorrido no dispositivo, não tempo de estudo efetivo. Acessibilidade automatizada (rótulos, foco, navegação, tema e viewport), sem certificação WCAG ou teste humano com leitor de tela. Disponibilidade do GitHub Pages não confirmada: URL pública não acessível pela consulta externa; a prévia local em Chrome não equivale a publicação do site.
## Manual
Visão geral: XP no cabeçalho abre Jornada Geral; Estatísticas Gerais exibem tentativas e resumos integrados. Simulados Gerais: escolher perfil, modalidade adaptada, origem, duração e referências; verificar capacidade, conferir omissões e aceitar; resolver, marcar, retomar pelo mesmo navegador; entregar manualmente ou por prazo; consultar correção; clicar explicitamente em Integrar resultado ao progresso. Se integração parcial, repetir a operação, sem apagar dados. Se aviso de conflito, preservar cópia de emergência e recarregar após salvar o que for necessário. Não abrir versão antiga em paralelo. Não utilizar navegador sem Web Locks para estudar. Não limpar localStorage. Regras oficiais permanecem bloqueadas.
## Próximas decisões
1. Homologação só após CI integral e pós-publicação, com evidência externa do Pages pendente se não acessível.
2. Retomar AUT-005 somente sob autorização: 107 lotes, 1.509 questões. Não há novas questões nesta etapa.
3. Futuro: completar documentação e lacunas de perfis mediante autorização; backup integral de sessões gerais e teste humano de acessibilidade.

## Correção de infraestrutura na validação
CI 159: a comparação do planejamento 3A apontava para base anterior à sua criação. Referência corrigida para c4091c65986cf474722d04d3dbc4cfb5093d5f9a, onde o documento existe; todas as demais verificações e referências preservadas. Main não alterada.

## Correção do CI 160
O código anterior deixava os controles habilitados durante o save assíncrono, mas interceptava os eventos em captura; selectOption podia alterar visualmente o seletor e perder o change antes de navegar. A correção reflete a espera no estado nativo disabled, aria-busy e aviso de status, restaura os controles previamente habilitados ao terminar e mantém o guard e o lock. O novo teste força a contenção no commit reprovado 5ce6a0a87d43fcd82af9a46139a10ea317719320 e testa a mesma troca de contexto nas cinco disciplinas corrigidas. O teste histórico browser-fase-2f.mjs permanece byte a byte idêntico e seu timeout não foi alterado. A comprovação dinâmica depende do resultado do CI.

CI 161: o contrato estático exige importação explícita isolada de withProgressWriteLock. Mantida a importação original e adicionada a importação separada do helper de UI; nenhum teste ou critério alterado. Reexecutar a suíte.

CI 162: navegador 2F original e regressões 3A.3–9 aprovados. O novo teste 3A.10 encontrou dois controles com data-nav=modulos no dashboard. Restringido o seletor ao menu lateral, sem alterar asserções, e antecipado o teste adicional no job para diagnóstico rápido. A suíte inteira permanece obrigatória.
