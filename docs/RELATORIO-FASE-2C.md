# Fase 2C — Navegação contextual

Base: 84032d438e759d8d9baf094f547e39b02ee8ac6c. Registro com cinco grupos e nove áreas curriculares. Somente Administração e Direito Administrativo está integrado (27 módulos, 1.260 questões). As outras quatro disciplinas exibem estado de preparação, sem acesso a dados de Administração. A visão Todas as disciplinas mostra apenas os dados disponíveis e um aviso de abrangência; Módulos apresenta os cinco grupos.

O seletor fica na barra lateral, usa a preferência exclusiva `estudoIntegrado.ui.discipline` e não grava progresso ao trocar de contexto. Sessões já existentes não são apagadas. Configurações e Sobre permanecem globais. O tema e o CSS original permanecem intactos. O catálogo pedagógico, aulas, questões, diagnósticos, mídias e gabaritos não foram editados.

A Fase 2C não introduz carregamento dinâmico dos conteúdos atuais: os agregadores ADM continuam estáticos. O registro de disciplinas prepara a integração progressiva na Fase 2D; os adaptadores e carregamento sob demanda serão implementados junto dos conteúdos reais, sem simular o banco das outras matérias.

Testes: `tests/fase-2c.test.mjs` (registro, isolamento, hashes, menus); `tests/fase-2c-browser.mjs` (Chromium). Consulte Actions para o resultado e o ZIP. Os testes legados da Fase 2A continuam pendentes de investigação. Google Drive permanece desabilitado até Fase 2F. Nenhum repositório de origem é alterado.

## Revisão dos testes legados (Fase 2A)

| Origem | Aprovados | Falhas |
|---|---:|---:|
| ADM-DIR | 20 | 4 |
| PT-ESTUDO | 119 | 6 |
| MAT-RACLOG | 429 | 53 |
| INFO-ESTUDO | 234 | 17 |
| DIR-CONSTITUCIONAL | 281 | 49 |
| Total | 1083 | 129 |

As cinco origens passaram na validação de catálogo, sem IDs ativos duplicados, vínculos de módulos inválidos, aulas ausentes ou questões ativas excluídas do Banco. Falhas observadas: ADM-DIR, quatro testes de lotes com expectativa textual de exibição do gabarito original; PT, expectativas antigas de contagem e um teste de sessão/autoavaliação que precisa revisão; INFO, CONST e MAT/RAC, testes herdados de Português executados fora do catálogo de origem; MAT/RAC, quatro divergências de hash em testes de lotes F04–F07; CONST, uma expectativa antiga de Drive desabilitado. A presença de testes herdados não justifica ignorar as demais falhas. Cada teste precisa ser classificado antes da homologação da disciplina.

Alerta pedagógico: 366 questões reais ADM-DIR possuem array optionComments ausente, quantidade divergente das alternativas ou comentário vazio, conforme predicado da auditoria. Este é um alerta estrutural, não uma avaliação de qualidade das explicações; preservar o conteúdo e tratar em revisão editorial separada. Nenhuma correção de gabarito ou conteúdo foi feita nesta fase.

[Artefato original de auditoria](https://github.com/profeniclas-lab/ESTUDO-INTEGRADO/actions/runs/48631326373/artifacts/16447362556).
