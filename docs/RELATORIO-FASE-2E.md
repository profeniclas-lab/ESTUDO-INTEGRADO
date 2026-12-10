# Fase 2E — Contrato pedagógico e auditoria

Camada compartilhada de elegibilidade, classificação, identidade composta (sem trocar IDs existentes), metadados de versão e comentários. Banco e simulados usam a mesma validação básica, com predicados de contexto originais preservados. A correção informa explicitamente quando não existe comentário individual, sem fabricar justificativas. O gabarito documental, quando armazenado como texto, é mostrado somente após resposta e separado do índice embaralhado. Exercícios e revisão conservam regras originais; a camada comum não substitui os motores específicos nem migra progresso.

## Investigação dos testes legados (Fase 2A)

- ADM: 4 falhas nos lotes 02–05, expectativas de exibição literal da alternativa original. A correção do Banco agora inclui o gabarito documental explícito; testes novos cobrem o fluxo. Os testes originais não foram alterados.
- PT: três testes de lotes antigos falharam; teste de contagem exige 560 questões apesar da inclusão de reais; teste de estrutura linha 49 espera startBankSession=false porque o lote real ainda estaria vazio, premissa superada. Outro teste de abertura de sessões precisa reavaliação.
- MAT: 4 hashes históricos F04–F07 divergem, já na origem congelada. F04 linha 28 compara ACTIVE_REAL_QUESTIONS dos lotes 01–03 a uma fotografia anterior; o agregador possui camadas de revisão REAL. Não atualizar hashes esperados sem auditar o histórico de alterações. A paridade integral com a Fase 2D é verificada, não certifica a fotografia histórica. Outros testes herdados de PT falham por catálogo, identidade e sorteio específico.
- INFO/CONST/MAT: numerosas expectativas de Português (POR-01, 27 módulos PT, contagens, textos-base, backup) incompatíveis com o catálogo ativo. INFO preserva a regra original de exercícios que inclui reais; outros quatro motores usam autorais. CONST também tem expectativa antiga de Drive desabilitado na origem.
- Totais originais: 1083 aprovados, 129 falhas. Não declarar resolução integral; classificação individual e reexecução dos legados remanescentes são pendências da homologação.

## Auditoria

A análise automatizada cobre questões ativas, versões arquivadas e só estudo. CSV por questão, por alternativa sinalizada e por módulo, com prioridade e textos originais. Critérios heurísticos: ausência, comprimento curto, circularidade, formulação genérica, repetição. Não confundir flag lexical com erro factual nem ausência de flag com qualidade aprovada. Não há reescrita editorial. Uma revisão humana individual deve explicar cada alternativa, inclusive EXCETO e questões de certo/errado, e preservar o gabarito de origem.

Google Drive permanece desativado e progresso segmentado; unificação de persistência na 2F, recursos multidisciplinares na 2G. Nenhum repositório original alterado.
