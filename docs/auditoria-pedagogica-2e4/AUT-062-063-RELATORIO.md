# AUT-062/063 — revisão P3
Base 47ea46d4b5e4ab4b3df81faed5613635a7fd3e72. Promoção condicionada à aprovação do CI precedente.
## Escopo congelado
AUT-062: 15 questões, 60 comentários, MAT-12 (13), RAC-01 (2). AUT-063: 15 questões, 58 comentários, RAC-01 (15). Total: 30 questões, 118 comentários, zero fundamentos alterados e zero questões novas.
## Fundamentação
Distribuição, fatoração, produtos notáveis, restrições de domínio, identificação de proposições fechadas, operador principal, alcance de conectivos, condição necessária, negação, tautologia, contradição, enumeração de valorações. Testes algébricos por substituição de valores e tabelas de duas e três letras incorporados ao teste cumulativo. Preservação de gabaritos e fundamentos.
## Aceitação esperada
884/1569 questões, 685 pendentes; 63/111 lotes, 48 pendentes; 3286 comentários, 189 fundamentos cumulativos; 824 snapshots. Banco preservado: 5547 questões, 141 módulos, 761 subtópicos. Publicação e ZIP condicionados ao CI.

## Correção de infraestrutura (execução 231)
O guard-fase-2e4 falhou com ENOBUFS ao ler o ledger anterior via git show, por exceder o buffer padrão de 1 MiB. Aumentado exclusivamente maxBuffer para 32 MiB, como já ocorre no guard 2F. Comparação integral do prefixo anterior permanece obrigatória. O teste de escopo exige exatamente essa alteração no guard; nenhum conteúdo, gabarito ou camada editorial mudou nesta correção. Nova homologação obrigatória.
