# DIF-033 — Informática

Base homologada: 1f74315cff75d4e91b16ea3370c2b804904112ca. Exatamente sete questões inéditas difíceis por módulo, 14 por lote; planejamento, formatos e subtópicos congelados preservados. Cenários fictícios autossuficientes. Referências reais planejadas consultadas pelos enunciados, alternativas e gabaritos disponíveis; referências indiretas orientam metodologia, não autoridade técnica. A nota e dificuldade são estimativas editoriais internas, não medidas psicométricas nem avaliações humanas cegas.

## Fundamentação técnica

Aulas curriculares dos módulos INF-07, INF-08 e documentação oficial consultada em 2026-12-11 (Google Documentos e Planilhas na versão web para computador, salvo indicação específica; cenários de backup explicitam premissas). A consulta ao guia CISA, quando aplicável, restringiu-se ao trecho indexado porque o documento integral não abriu.

- Google Docs Editors Help, Search and use find and replace — https://support.google.com/docs/answer/62754?hl=en
- Google Docs Editors Help, Suggest edits — https://support.google.com/docs/answer/6033474/
- Google Workspace Learning Center, Share a final document — https://support.google.com/a/users/answer/9283053?hl=en
- Google Drive Help, Share and manage access to files and folders — https://support.google.com/drive/answer/7166529
- Google Docs Editors Help, Print a file — https://support.google.com/docs/answer/143346?co=GENIE_PLATFORM%3DDesktop&hl=en-GB
- Google Docs Editors Help, Collaborate and comment — https://support.google.com/docs/answer/6239410?hl=en-GB
- Google Docs Editors Help, Find what's changed in a file — https://support.google.com/docs/answer/190843?hl=en
- Google Docs Editors Help, Add a title, heading, or table of contents — https://support.google.com/docs/answer/116338?co=GENIE.Platform%3DDesktop&hl=en-en-4
- Google Docs Editors Help, Reference data from other sheets — https://support.google.com/docs/answer/75943?hl=en-NP
- Google Docs Editors Help, Edit & format a spreadsheet — https://support.google.com/docs/answer/46973?hl=en
- Google Docs Editors Help, Conditional formatting rules (referências relativas e absolutas) — https://support.google.com/docs/answer/78413?hl=en
- Google Docs Editors Help, Format numbers in a spreadsheet — https://support.google.com/docs/answer/56470?hl=en-en-2
- Google Docs Editors Help, Protect, hide and edit sheets — https://support.google.com/docs/answer/1218656?hl=en-to
- Google Docs Editors Help, Automatically create a series or list — https://support.google.com/docs/answer/75509?hl=en-001

## Auditoria

Triagem preliminar conjunta: 267 registros anteriores (quatro módulos, nove coleções reais de Informática e DIF-030/031), além de 28 propostas; zero duplicidades exatas e zero candidatos com Jaccard de trigramas ≥ 0,55 (máximo 0,0955414). Todos os 28 itens têm cinco alternativas, comentários específicos para cada alternativa, fundamento, conceito, armadilha, dica, exemplo e desafio resolvido. Sem alertas na pré-checagem de comprimento, gabarito e comentários genéricos. Verificação cumulativa global condicionada ao CI.

| ID | Tipo | Gabarito | Nota editorial (%) |
|---|---|---:|---:|
| Q-INF-07-004-2F-01 | classica | B | 92.25 |
| Q-INF-07-005-2F-02 | classica | D | 92.25 |
| Q-INF-07-001-2F-03 | classica | A | 92.25 |
| Q-INF-07-003-2F-04 | afirmacoes | C | 92.25 |
| Q-INF-07-002-2F-05 | vfseq | E | 92.25 |
| Q-INF-07-004-2F-06 | classica | B | 92.25 |
| Q-INF-07-005-2F-07 | classica | D | 92.25 |
| Q-INF-08-001-2F-01 | classica | E | 92.25 |
| Q-INF-08-002-2F-02 | classica | C | 93 |
| Q-INF-08-003-2F-03 | classica | B | 92.25 |
| Q-INF-08-004-2F-04 | afirmacoes | D | 92.25 |
| Q-INF-08-005-2F-05 | vfseq | A | 92.25 |
| Q-INF-08-001-2F-06 | classica | C | 92.25 |
| Q-INF-08-002-2F-07 | classica | E | 93 |

Projeção conjunta: 434/987, 553 pendentes, banco 4.994. Publicação em main somente após CI e pacote.

## Correção após a primeira execução de CI

A execução nº 73 (https://github.com/profeniclas-lab/ESTUDO-INTEGRADO/actions/runs/48857487167) rejeitou a questão Q-INF-08-001-2F-06 porque a normalização textual de sinais de fórmula tornava três opções indistinguíveis. Os dois distratores foram reformulados com resultados de células diferentes; gabarito C, subtópico e formato permanecem inalterados. A tentativa reprovada foi preservada na branch fase-2f-dif-032-033-tentativa-reprovada. A branch de validação foi reconstruída a partir da última main homologada, sem alteração de testes ou de entregas já aprovadas.
