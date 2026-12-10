# Relatório de referência — Fase 2A

Consulta ao GitHub: 10/12/2026. Os commits e as árvores Git completos estão em `fontes-fase-2a.json`. Os identificadores anteriormente obtidos pelo endpoint de árvore consultado com a branch correspondem aos commits confirmados agora; o manifesto distingue ambos.

| Origem | Módulos identificados | Arquivos de lotes reais | Arquivos em tests/ | Arquivos rastreados (inventário preliminar) |
|---|---:|---:|---:|---:|
| Adm-Dir | 27 | 9 | 25 | 236 |
| pt-estudo | 27 | 15 | 21 | 327 |
| MAT-RACLOG-ESTUDO | 38 | 15 | 63 | 494 |
| info-estudo | 26 | 9 | 29 | 497 |
| dir-constitucional | 23 | 11 | 48 | 473 |
| Total | 141 | 59 | 186 | 2027 |

Os 59 arquivos de lotes não representam 59 questões e podem incluir agregadores. As 186 entradas em tests/ não equivalem ao número de testes executáveis. Contagens de módulos e arquivos serão conferidas pela execução completa. Nenhum número de questões é estimado neste relatório.

## Método de auditoria

- Clonar somente os commits fixados, em diretórios temporários, verificando commit e árvore antes de qualquer importação.
- Calcular SHA-256 dos arquivos rastreados, incluindo mídias e documentação; registrar hashes dos objetos exportados com ordenação das chaves e manutenção da ordem das listas.
- Importar `js/data/modules.js`, `questions.js`, `lessons.js` e `diagnostics.js` de cada fonte, não pesquisar todas as cópias históricas.
- Contar catálogo publicado, pendente, subtópicos, aulas e cartões de diagnóstico. Contar separadamente os registros dos agregadores e os retornados pela função `bank()` original, sem filtros de usuário. A função privada é exposta apenas em um arquivo temporário na cópia descartável, removido depois. O resultado não altera os dados originais.
- Em MAT-RACLOG, usar ACTIVE_QUESTIONS em vez de QUESTIONS, contabilizar ALL_QUESTION_VERSIONS menos os IDs ativos como versões arquivadas e STUDY_ONLY_REAL_QUESTIONS como estudo exclusivo. Nas outras fontes, N/D significa que essas coleções não são exportadas; arquivos históricos continuam no manifesto, mas não foram interpretados individualmente.
- Contar questões por módulo e origem explícita (REAL ou AUTORAL). Registros sem classificação são registrados separadamente. Conferir IDs repetidos, vínculos, aulas e presença de comentários e explicações. A análise de presença não mede qualidade pedagógica.
- Executar os arquivos `tests/**/*.test.mjs/js/cjs` rastreados usando Node.js 22, preservando o log e o código de saída. Não assume aprovação dos testes. Não roda testes manuais, scripts avulsos, testes de navegador ou verificação de OAuth.
- Detectar colisões de IDs entre fontes. Os hashes dos registros permitirão comparações futuras, inclusive de campos pedagógicos e versões. Recursos herdados aparecem na lista de arquivos, não automaticamente no catálogo.

## Portão de aprovação antes da Fase 2B

As cinco auditorias precisam retornar inventários válidos, com contagens e hashes. Divergências de catálogo, IDs, classificação, itens fora do banco e falhas em testes devem ser analisadas. Falhas preexistentes devem ser documentadas, não apagadas. A base ADM-DIR e a adoção seletiva do motor avançado de MAT-RACLOG continuam propostas, sujeitas aos resultados. A aplicação nova ainda não existe.

## Limitações

O acesso ao GitHub forneceu metadados e arquivos textuais, mas não permitiu baixar as cinco cópias completas para o ambiente local. A execução remota integral ainda não ocorreu. O pacote inclui um autoteste sintético que valida a metodologia; não comprova a compatibilidade com todos os dados reais. Não houve commits, uploads, alterações de repositório nem acesso ao progresso pessoal do estudante. O fluxo de GitHub Actions foi escolhido para evitar instalação de programas no computador do usuário. Se indisponível, usar os ZIPs fixados em LEIA-ME-FASE-2A.md.
