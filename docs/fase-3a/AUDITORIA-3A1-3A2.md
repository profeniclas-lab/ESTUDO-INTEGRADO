# Auditoria técnica e ajustes do shell — 3A.1/3A.2

Data 12/12/2026. Checkpoint: 668e0f6eb49acc918510a50d324bf1a28b33ff92. Evidências de homologação 2F: [CI 138](https://github.com/profeniclas-lab/ESTUDO-INTEGRADO/actions/runs/48973518854), relatório docs/ampliacao-dificeis-2f/ENCERRAMENTO-GERAL-2F.md. Dados de base: 5.547 ativas; 141 módulos, 761 subtópicos; 53 arquivadas e 4 somente-estudo. Não se declara nova revisão semântica.

## Arquitetura verificada
| Motor | Entrada | Chave isolada localStorage | Identidade |
|---|---|---|---|
| ADM | index.html / js/start.js | estudoIntegrado.v1.state | estudo-integrado |
| PT | disciplinas/pt/index.html | estudoIntegrado.pt.v1.state | estudo-integrado-pt |
| INF | disciplinas/inf/index.html | estudoIntegrado.inf.v1.state | estudo-integrado-inf |
| CONST | disciplinas/const/index.html | estudoIntegrado.const.v1.state | estudo-integrado-const |
| MAT/RAC | disciplinas/mat/index.html | estudoIntegrado.mat.v1.state | estudo-integrado-mat |

Cinco entradas com 11 rotas individuais; js/core/discipline-router.js seleciona contexto e carrega motor correspondente; contexto all mostra cartões das cinco disciplinas, não agrega progresso. Cada motor protege armazenamento com inspeção de estado, identidade, schema v3 e proteção contra conflitos; backup/restauração e recuperação são isolados. Tema é compartilhado via estudoIntegrado.ui.theme. Não ler ou modificar chaves legadas externas. Em ADM, study-journey.js calcula totalXP por eventos registrados; não inventa XP retroativo. Para 3A.3 será necessário confrontar os contratos de jornada dos cinco motores, validar estados sem normalização destrutiva, distinguir indisponibilidade de zero, somar por namespace, atualizar na mesma página e em outras abas. Não foi feita leitura de dados pessoais de navegador.

## Achados
- P1 futuro: integração de progresso/simulado exige evitar gravação cruzada, contagem duplicada, perda em conflito e adulteração de registros. Não iniciar antes de contrato e testes específicos.
- P2 corrigido no código desta entrega: sidebar tinha overflow-y:auto, mas no desktop a linha grid crescia com o conteúdo, sem limite de viewport; tornava o menu dependente da rolagem do documento. CSS comum limita altura e usa sticky apenas no desktop; drawer mobile continua fixo, com contenção de overscroll; documento continua rolando como antes para preservar comportamentos legados.
- P2 corrigido no código desta entrega: indicador visual Fase 2D era exibido no header dos cinco shells. Substituído por reserva textual XP geral —, sem número e sem ação enganosa até 3A.3/3A.4. Mantém botão de tema à esquerda da reserva, responsividade e contraste. Nenhuma versão histórica apagada; título inicial da raiz deixa de exibir a fase.
- P3 residual: README e mensagem da visão geral ainda citam 4.560 questões (número da integração 2D); registrar atualização em 3A.3/3A.5, não modificar módulos de conteúdo nesta entrega. Textos de fase em áreas históricas não são o indicador de cabeçalho autorizado.
- P1 pedagógico residual: 1.509 questões AUT e revisão semântica independente da 2F, fora do escopo.

## Alterações e garantias
Cinco HTMLs recebem uma folha comum CSS; os 11 botões e scripts originais são comparados com o checkpoint. Não houve mudança em js/data, conteúdo, imagens, motores, armazenamento, tema, rotas, módulos, aulas, diagnósticos ou flashcards. A autorização em guard-fase-3a.mjs é restrita a seis caminhos e blobs exatos; os guards anteriores mantêm suas verificações e recebem somente essa exceção explícita. Teste de escopo 3A verifica a lista completa de arquivos adicionados/modificados e rejeita deleções/renomeações, sem substituir testes anteriores. O workflow cumulativo existente mantém os nove jobs e adiciona testes de escopo e de navegador em cada disciplina, com evidência em cinco capturas desktop e cinco mobile. A auditoria é estática até confirmação do CI; o resultado efetivo pertence ao workflow do commit publicado. Artefatos com nomes históricos preservados para compatibilidade, contendo também os relatórios 3A no ZIP de auditoria.

## Limites e próximo passo
Não se implantou agregador de XP, jornada geral, estatística geral, nem simulado geral. Nenhuma prova ou edital foi recebido. Compatibilidade com navegadores reais além do Chrome automatizado requer inspeção adicional. O progresso local de cada usuário não foi acessado. Próxima autorização sugerida: 3A.3, sistema de XP/progresso geral somente leitura; 3A.4 depois, respeitando a sequência.

## Registro da primeira execução
CI 139: sete jobs históricos, testes cumulativos, proteção de dados, escopo exato e navegador legado aprovados. O teste novo detectou XP ultrapassando o cabeçalho em ADM a 320 px. Publicação bloqueada; pacote completo não gerado. Corrigida a trilha grid móvel para minmax(0,1fr), limite da largura do cabeçalho e truncamento seguro da marca, preservando controles. Mantida a asserção de cabimento do XP e acrescentado diagnóstico geométrico; nova execução integral obrigatória.

## Validação do legado 2C
CI 140 aprovou os nove jobs, incluindo as cinco disciplinas em Chrome desktop e mobile de 320 px, e gerou os dois ZIPs. Após publicação de b65911d, workflow 2C 4 (48978472646) falhou porque o teste histórico espera somente ADM disponível, 27 módulos e 1.260 questões (assertiva na linha 10), não o catálogo integrado. Isso é incompatibilidade preexistente entre épocas do catálogo, não regressão de navegação 3A. Preservados ambos os arquivos de teste 2C byte por byte; checkout do workflow histórico fixado no commit 4c2c64b (CI 2C 3 aprovado), tal como os outros testes históricos. Workflow 2C passa a disparar também na branch 3A; catálogo atual continua testado integralmente no cumulativo, sem relaxar asserções. Teste de escopo autoriza exclusivamente mais esse arquivo de infraestrutura, verifica o ref histórico e os hashes dos testes 2C. Nova execução obrigatória antes da publicação desse ajuste.
