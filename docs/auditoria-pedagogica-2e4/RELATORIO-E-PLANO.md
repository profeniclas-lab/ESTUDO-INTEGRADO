# Fase 2E.4 — Auditoria detalhada e plano de revisão

Base: 2ad3561cc005870d47c843e8e84baa0df1d08630. Reclassificação dos CSVs de auditoria validados da Fase 2E.3. Conferência de contagens, igualdade dos alertas por ID, distribuição por módulo e cobertura sem duplicação. Nenhuma questão foi reescrita.

| Disciplina | Autorais | Sinalizadas | Curtos | Repetidos | Fundamento curto | P1 | P2 | P3 | Alternativas |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| const | 620 | 581 | 581 | 3 | 95 | 95 | 127 | 359 | 2042 |
| mat | 940 | 383 | 370 | 0 | 22 | 9 | 16 | 358 | 1472 |
| pt | 560 | 315 | 297 | 0 | 57 | 39 | 20 | 256 | 1201 |
| adm | 757 | 177 | 49 | 114 | 15 | 115 | 14 | 48 | 817 |
| inf | 520 | 113 | 113 | 0 | 0 | 0 | 0 | 113 | 452 |
| TOTAL | 3397 | 1569 | 1410 | 117 | 189 | 258 | 177 | 1134 | 5984 |

**111 lotes**, até 15 questões por lote, 5984 comentários a revisar e 189 fundamentos sinalizados. Prioridades exclusivas P1 (repetição ou múltiplos tipos), P2 (fundamento curto ou comentário com até quatro palavras), P3 (demais curtos). Tipos de alerta podem se sobrepor.

## Módulos
| Disciplina | Módulo | Título | Autorais | Sinalizadas | Curtos | Repetidos | Fundamento | P1 | P2 | P3 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| const | CONST-01 | Teoria da Constituição e classificações | 24 | 23 | 23 | 0 | 1 | 1 | 2 | 20 |
| const | CONST-02 | Poder constituinte e emendas constitucionais | 24 | 24 | 24 | 0 | 0 | 0 | 3 | 21 |
| const | CONST-03 | Princípios fundamentais | 24 | 22 | 22 | 2 | 4 | 4 | 6 | 12 |
| const | CONST-04 | Direitos e deveres individuais e coletivos | 36 | 36 | 36 | 0 | 3 | 3 | 15 | 18 |
| const | CONST-05 | Remédios constitucionais | 28 | 28 | 28 | 0 | 1 | 1 | 11 | 16 |
| const | CONST-06 | Direitos sociais | 24 | 24 | 24 | 0 | 3 | 3 | 7 | 14 |
| const | CONST-07 | Nacionalidade | 24 | 24 | 24 | 0 | 0 | 0 | 8 | 16 |
| const | CONST-08 | Direitos políticos | 24 | 24 | 24 | 1 | 5 | 5 | 6 | 13 |
| const | CONST-09 | Partidos políticos | 20 | 18 | 18 | 0 | 0 | 0 | 3 | 15 |
| const | CONST-10 | Organização federativa e competências | 28 | 26 | 26 | 0 | 3 | 3 | 4 | 19 |
| const | CONST-11 | União, Estados, DF e Municípios | 28 | 23 | 23 | 0 | 8 | 8 | 1 | 14 |
| const | CONST-12 | Administração pública na Constituição | 36 | 29 | 29 | 0 | 0 | 0 | 6 | 23 |
| const | CONST-13 | Servidores públicos | 28 | 25 | 25 | 0 | 1 | 1 | 6 | 18 |
| const | CONST-14 | Poder Legislativo | 28 | 27 | 27 | 0 | 10 | 10 | 1 | 16 |
| const | CONST-15 | Processo legislativo | 28 | 25 | 25 | 0 | 8 | 8 | 3 | 14 |
| const | CONST-16 | Fiscalização e Tribunais de Contas | 28 | 27 | 27 | 0 | 7 | 7 | 5 | 15 |
| const | CONST-17 | Poder Executivo | 24 | 23 | 23 | 0 | 6 | 6 | 4 | 13 |
| const | CONST-18 | Poder Judiciário | 28 | 25 | 25 | 0 | 5 | 5 | 7 | 13 |
| const | CONST-19 | Funções essenciais à Justiça | 24 | 22 | 22 | 0 | 8 | 8 | 1 | 13 |
| const | CONST-20 | Controle de constitucionalidade | 28 | 24 | 24 | 0 | 0 | 0 | 8 | 16 |
| const | CONST-21 | Defesa do Estado e segurança pública | 24 | 23 | 23 | 0 | 9 | 9 | 5 | 9 |
| const | CONST-22 | Ordem social e econômica | 32 | 32 | 32 | 0 | 13 | 13 | 6 | 13 |
| const | CONST-23 | Constituição do Rio Grande do Norte | 28 | 27 | 27 | 0 | 0 | 0 | 9 | 18 |
| mat | MAT-01 | Conjuntos numéricos e operações fundamentais | 40 | 31 | 28 | 0 | 4 | 1 | 4 | 26 |
| mat | MAT-02 | Frações, decimais e dízimas | 20 | 18 | 18 | 0 | 2 | 2 | 0 | 16 |
| mat | MAT-03 | Potenciação, radiciação e notação científica | 40 | 23 | 23 | 0 | 2 | 2 | 0 | 21 |
| mat | MAT-04 | Divisibilidade, números primos, MMC e MDC | 40 | 18 | 18 | 0 | 0 | 0 | 1 | 17 |
| mat | MAT-05 | Expressões numéricas e resolução de problemas | 20 | 5 | 5 | 0 | 0 | 0 | 0 | 5 |
| mat | MAT-06 | Razão, proporção e divisão proporcional | 20 | 5 | 5 | 0 | 0 | 0 | 0 | 5 |
| mat | MAT-07 | Regra de três, escalas e grandezas | 20 | 15 | 15 | 0 | 0 | 0 | 0 | 15 |
| mat | MAT-08 | Porcentagem e variação percentual | 20 | 12 | 12 | 0 | 0 | 0 | 0 | 12 |
| mat | MAT-09 | Juros simples e descontos | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | MAT-10 | Juros compostos e capitalização | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | MAT-11 | Matemática financeira aplicada à gestão | 40 | 25 | 25 | 0 | 0 | 0 | 0 | 25 |
| mat | MAT-12 | Expressões algébricas e produtos notáveis | 40 | 23 | 22 | 0 | 1 | 0 | 1 | 22 |
| mat | MAT-13 | Equações e inequações do primeiro grau | 20 | 9 | 9 | 0 | 0 | 0 | 0 | 9 |
| mat | MAT-14 | Sistemas de equações lineares | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | MAT-15 | Equações e funções quadráticas | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | MAT-16 | Funções, relações e interpretação de gráficos | 20 | 4 | 4 | 0 | 0 | 0 | 0 | 4 |
| mat | MAT-17 | Sequências numéricas, PA e PG | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | MAT-18 | Grandezas, unidades e conversões | 40 | 19 | 18 | 0 | 3 | 2 | 2 | 15 |
| mat | MAT-19 | Ângulos, triângulos e relações geométricas | 40 | 20 | 17 | 0 | 3 | 0 | 3 | 17 |
| mat | MAT-20 | Geometria plana: perímetros e áreas | 20 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| mat | MAT-21 | Geometria espacial: áreas e volumes | 20 | 6 | 6 | 0 | 0 | 0 | 0 | 6 |
| mat | MAT-22 | Leitura de tabelas, gráficos e indicadores | 40 | 20 | 20 | 0 | 1 | 1 | 0 | 19 |
| mat | MAT-23 | Estatística descritiva | 20 | 6 | 5 | 0 | 1 | 0 | 1 | 5 |
| mat | MAT-24 | Contagem, combinatória e probabilidade | 20 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| mat | RAC-01 | Proposições, sentenças e valores lógicos | 40 | 22 | 22 | 0 | 0 | 0 | 0 | 22 |
| mat | RAC-02 | Conectivos e linguagem simbólica | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| mat | RAC-03 | Tabelas-verdade e proposições compostas | 20 | 4 | 3 | 0 | 1 | 0 | 1 | 3 |
| mat | RAC-04 | Equivalências lógicas fundamentais | 20 | 3 | 3 | 0 | 0 | 0 | 0 | 3 |
| mat | RAC-05 | Negações de frases e quantificadores | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| mat | RAC-06 | Argumentação lógica e validade | 20 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| mat | RAC-07 | Conjuntos e diagramas lógicos | 20 | 3 | 2 | 0 | 1 | 0 | 1 | 2 |
| mat | RAC-08 | Sequências, padrões e regularidades | 20 | 4 | 4 | 0 | 0 | 0 | 0 | 4 |
| mat | RAC-09 | Ordenação, posições e relações | 20 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| mat | RAC-10 | Associação de informações e dedução | 20 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |
| mat | RAC-11 | Raciocínio lógico-matemático aplicado | 20 | 10 | 10 | 0 | 0 | 0 | 0 | 10 |
| mat | RAC-12 | Princípios de contagem e probabilidade lógica | 20 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| mat | RAC-13 | Condicionais e raciocínio por hipóteses | 20 | 11 | 10 | 0 | 2 | 1 | 1 | 9 |
| mat | RAC-14 | Raciocínio visual, espacial e interpretação | 20 | 9 | 9 | 0 | 0 | 0 | 0 | 9 |
| pt | POR-01 | Interpretação e compreensão textual | 20 | 18 | 18 | 0 | 10 | 10 | 0 | 8 |
| pt | POR-02 | Estrutura e organização textual | 20 | 14 | 14 | 0 | 0 | 0 | 0 | 14 |
| pt | POR-03 | Tipos, gêneros e funções da linguagem | 20 | 15 | 15 | 0 | 0 | 0 | 0 | 15 |
| pt | POR-04 | Coerência e coesão textual | 20 | 6 | 6 | 0 | 0 | 0 | 0 | 6 |
| pt | POR-05 | Semântica e significação | 20 | 12 | 11 | 0 | 2 | 1 | 1 | 10 |
| pt | POR-06 | Variação linguística e adequação | 20 | 10 | 10 | 0 | 1 | 1 | 1 | 8 |
| pt | POR-07 | Ortografia e emprego de letras | 20 | 13 | 9 | 0 | 6 | 2 | 4 | 7 |
| pt | POR-08 | Acentuação gráfica e hífen | 20 | 16 | 14 | 0 | 10 | 8 | 3 | 5 |
| pt | POR-09 | Estrutura e formação de palavras | 20 | 16 | 14 | 0 | 7 | 5 | 2 | 9 |
| pt | POR-10 | Substantivos, artigos e adjetivos | 20 | 13 | 13 | 0 | 1 | 1 | 0 | 12 |
| pt | POR-11 | Pronomes e referência | 20 | 15 | 12 | 0 | 4 | 1 | 3 | 11 |
| pt | POR-12 | Verbos e flexão verbal | 20 | 15 | 12 | 0 | 4 | 1 | 3 | 11 |
| pt | POR-13 | Advérbios, preposições, conjunções e interjeições | 20 | 16 | 15 | 0 | 3 | 2 | 1 | 13 |
| pt | POR-14 | Sintaxe da oração e termos essenciais | 20 | 16 | 16 | 0 | 4 | 4 | 0 | 12 |
| pt | POR-15 | Termos integrantes e acessórios da oração | 20 | 15 | 15 | 0 | 1 | 1 | 0 | 14 |
| pt | POR-16 | Concordância verbal e nominal | 20 | 8 | 8 | 0 | 0 | 0 | 0 | 8 |
| pt | POR-17 | Regência verbal e nominal | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| pt | POR-18 | Crase | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| pt | POR-19 | Período composto: coordenação e subordinação | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| pt | POR-20 | Pontuação | 20 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| pt | POR-21 | Colocação pronominal | 20 | 4 | 4 | 0 | 0 | 0 | 0 | 4 |
| pt | POR-22 | Reescrita, correção e paralelismo | 20 | 11 | 11 | 0 | 1 | 1 | 0 | 10 |
| pt | POR-23 | Figuras de linguagem e recursos expressivos | 20 | 14 | 13 | 0 | 2 | 1 | 1 | 12 |
| pt | POR-24 | Produção textual para provas discursivas | 20 | 12 | 12 | 0 | 0 | 0 | 0 | 12 |
| pt | RED-01 | Fundamentos e qualidade da Redação Oficial | 24 | 9 | 8 | 0 | 1 | 0 | 1 | 8 |
| pt | RED-02 | Padrão ofício e expedientes oficiais | 28 | 8 | 8 | 0 | 0 | 0 | 0 | 8 |
| pt | RED-03 | Comunicações institucionais e aplicação prática | 28 | 16 | 16 | 0 | 0 | 0 | 0 | 16 |
| adm | ADM-01 | Fundamentos de Administração | 33 | 6 | 2 | 0 | 4 | 0 | 4 | 2 |
| adm | ADM-02 | Processo Administrativo | 30 | 7 | 5 | 0 | 2 | 0 | 2 | 5 |
| adm | ADM-03 | Planejamento | 29 | 5 | 5 | 0 | 0 | 0 | 0 | 5 |
| adm | ADM-04 | Organização | 28 | 3 | 1 | 0 | 2 | 0 | 2 | 1 |
| adm | ADM-05 | Direção, liderança e motivação | 34 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| adm | ADM-06 | Controle e avaliação | 22 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| adm | ADM-07 | Gestão de Pessoas | 34 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| adm | ADM-08 | Comunicação e comportamento organizacional | 31 | 6 | 2 | 0 | 4 | 0 | 4 | 2 |
| adm | ADM-09 | Gestão da Qualidade | 24 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| adm | ADM-10 | Administração de Materiais e Patrimônio | 30 | 5 | 0 | 5 | 0 | 5 | 0 | 0 |
| adm | ADM-11 | Gestão de Processos | 25 | 7 | 2 | 5 | 1 | 6 | 0 | 1 |
| adm | ADM-12 | Atendimento ao Público e Relações Interpessoais | 23 | 3 | 0 | 3 | 0 | 3 | 0 | 0 |
| adm | AP-13 | Conceitos Fundamentais de Administração Pública | 18 | 6 | 1 | 5 | 0 | 5 | 0 | 1 |
| adm | AP-14 | Modelos de Administração Pública | 21 | 8 | 1 | 7 | 0 | 7 | 0 | 1 |
| adm | DA-15 | Princípios da Administração Pública | 31 | 8 | 0 | 8 | 0 | 8 | 0 | 0 |
| adm | DA-16 | Organização da Administração Pública | 35 | 15 | 6 | 8 | 1 | 8 | 1 | 6 |
| adm | DA-17 | Agentes Públicos | 46 | 13 | 5 | 8 | 0 | 8 | 0 | 5 |
| adm | DA-18 | Poderes da Administração Pública | 27 | 11 | 4 | 7 | 0 | 7 | 0 | 4 |
| adm | DA-19 | Atos Administrativos | 28 | 9 | 0 | 8 | 1 | 8 | 1 | 0 |
| adm | DA-20 | Serviços Públicos | 26 | 7 | 0 | 7 | 0 | 7 | 0 | 0 |
| adm | DA-21 | Licitações e Contratos Administrativos | 43 | 9 | 1 | 8 | 0 | 8 | 0 | 1 |
| adm | DA-22 | Responsabilidade Civil do Estado | 21 | 9 | 2 | 7 | 0 | 7 | 0 | 2 |
| adm | DA-23 | Controle da Administração Pública | 22 | 8 | 2 | 6 | 0 | 6 | 0 | 2 |
| adm | DA-24 | Improbidade Administrativa | 26 | 8 | 1 | 7 | 0 | 7 | 0 | 1 |
| adm | DA-25 | Processo Administrativo | 32 | 7 | 1 | 6 | 0 | 6 | 0 | 1 |
| adm | DA-26 | Bens Públicos | 17 | 6 | 2 | 4 | 0 | 4 | 0 | 2 |
| adm | DA-27 | Intervenção do Estado na Propriedade | 21 | 7 | 2 | 5 | 0 | 5 | 0 | 2 |
| inf | INF-01 | Fundamentos de informática e representação da informação | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| inf | INF-02 | Hardware e periféricos de computadores | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| inf | INF-03 | Windows 11 — ambiente e operações básicas | 20 | 9 | 9 | 0 | 0 | 0 | 0 | 9 |
| inf | INF-04 | Windows 11 — Explorador de Arquivos e organização | 20 | 9 | 9 | 0 | 0 | 0 | 0 | 9 |
| inf | INF-05 | Armazenamento, backup e serviços em nuvem | 20 | 8 | 8 | 0 | 0 | 0 | 0 | 8 |
| inf | INF-06 | Google Documentos — criação e edição | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-07 | Google Documentos — revisão e colaboração | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-08 | Google Planilhas — fundamentos | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-09 | Google Planilhas — fórmulas e funções | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-10 | Google Planilhas — análise, gráficos e impressão | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-11 | Internet, web e serviços digitais | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-12 | Navegadores: Chrome, Edge e Firefox | 20 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| inf | INF-13 | Pesquisa avançada e avaliação de fontes | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| inf | INF-14 | Correio eletrônico e comunicação institucional | 20 | 6 | 6 | 0 | 0 | 0 | 0 | 6 |
| inf | INF-15 | Google Workspace e trabalho colaborativo | 20 | 7 | 7 | 0 | 0 | 0 | 0 | 7 |
| inf | INF-16 | Redes de computadores — fundamentos | 20 | 3 | 3 | 0 | 0 | 0 | 0 | 3 |
| inf | INF-17 | Redes — equipamentos, endereçamento e serviços | 20 | 3 | 3 | 0 | 0 | 0 | 0 | 3 |
| inf | INF-18 | Segurança da informação — princípios | 20 | 8 | 8 | 0 | 0 | 0 | 0 | 8 |
| inf | INF-19 | Ameaças digitais e engenharia social | 20 | 6 | 6 | 0 | 0 | 0 | 0 | 6 |
| inf | INF-20 | Higiene digital e proteção de dados | 20 | 8 | 8 | 0 | 0 | 0 | 0 | 8 |
| inf | INF-21 | Microsoft Word — edição e formatação | 20 | 5 | 5 | 0 | 0 | 0 | 0 | 5 |
| inf | INF-22 | Microsoft Excel — fundamentos e organização | 20 | 5 | 5 | 0 | 0 | 0 | 0 | 5 |
| inf | INF-23 | Microsoft Excel — fórmulas e análise | 20 | 4 | 4 | 0 | 0 | 0 | 0 | 4 |
| inf | INF-24 | Apresentações e ferramentas de escritório | 20 | 11 | 11 | 0 | 0 | 0 | 0 | 11 |
| inf | INF-25 | LibreOffice, Linux e interoperabilidade | 20 | 6 | 6 | 0 | 0 | 0 | 0 | 6 |
| inf | INF-26 | Inteligência Artificial e aplicações no serviço público | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Lotes
| Lote | Disciplina | Prioridade | Questões | Alternativas | Fundamentos | Módulos |
|---|---|---|---:|---:|---:|---|
| AUT-001 | const | P1 | 15 | 52 | 15 | CONST-22, CONST-14 |
| AUT-002 | const | P1 | 15 | 50 | 15 | CONST-14, CONST-21 |
| AUT-003 | const | P1 | 15 | 50 | 15 | CONST-21, CONST-11, CONST-15 |
| AUT-004 | const | P1 | 15 | 52 | 15 | CONST-15, CONST-19, CONST-16 |
| AUT-005 | const | P1 | 15 | 54 | 15 | CONST-16, CONST-17, CONST-08, CONST-18 |
| AUT-006 | const | P1 | 15 | 52 | 15 | CONST-18, CONST-03, CONST-04, CONST-06, CONST-10 |
| AUT-007 | const | P1 | 5 | 20 | 5 | CONST-10, CONST-01, CONST-05, CONST-13 |
| AUT-008 | mat | P1 | 9 | 26 | 9 | MAT-02, MAT-03, MAT-18, MAT-01, MAT-22, RAC-13 |
| AUT-009 | pt | P1 | 15 | 54 | 15 | POR-01, POR-08 |
| AUT-010 | pt | P1 | 15 | 58 | 15 | POR-08, POR-09, POR-14, POR-07, POR-13 |
| AUT-011 | pt | P1 | 9 | 34 | 9 | POR-13, POR-05, POR-06, POR-10, POR-11, POR-12, POR-15, POR-22, POR-23 |
| AUT-012 | adm | P1 | 15 | 75 | 0 | DA-15, DA-16 |
| AUT-013 | adm | P1 | 15 | 75 | 0 | DA-16, DA-17, DA-19 |
| AUT-014 | adm | P1 | 15 | 75 | 0 | DA-19, DA-21, AP-14 |
| AUT-015 | adm | P1 | 15 | 75 | 0 | AP-14, DA-18, DA-20 |
| AUT-016 | adm | P1 | 15 | 75 | 0 | DA-20, DA-22, DA-24 |
| AUT-017 | adm | P1 | 15 | 74 | 1 | ADM-11, DA-23, DA-25 |
| AUT-018 | adm | P1 | 15 | 75 | 0 | DA-25, ADM-10, AP-13, DA-27 |
| AUT-019 | adm | P1 | 10 | 50 | 0 | DA-27, DA-26, ADM-12 |
| AUT-020 | const | P2 | 15 | 60 | 0 | CONST-04 |
| AUT-021 | const | P2 | 15 | 60 | 0 | CONST-05, CONST-23 |
| AUT-022 | const | P2 | 15 | 60 | 0 | CONST-23, CONST-07, CONST-20 |
| AUT-023 | const | P2 | 15 | 58 | 0 | CONST-20, CONST-06, CONST-18 |
| AUT-024 | const | P2 | 15 | 58 | 0 | CONST-18, CONST-03, CONST-08 |
| AUT-025 | const | P2 | 15 | 60 | 0 | CONST-08, CONST-12, CONST-13, CONST-22 |
| AUT-026 | const | P2 | 15 | 56 | 0 | CONST-22, CONST-16, CONST-21 |
| AUT-027 | const | P2 | 15 | 54 | 0 | CONST-10, CONST-17, CONST-02, CONST-09, CONST-15 |
| AUT-028 | const | P2 | 7 | 24 | 0 | CONST-15, CONST-01, CONST-11, CONST-14, CONST-19 |
| AUT-029 | mat | P2 | 15 | 38 | 12 | MAT-01, MAT-19, MAT-18, MAT-04, MAT-12, MAT-23, RAC-03, RAC-07, RAC-10 |
| AUT-030 | mat | P2 | 1 | 2 | 1 | RAC-13 |
| AUT-031 | pt | P2 | 15 | 36 | 14 | POR-07, POR-08, POR-11, POR-12, POR-09 |
| AUT-032 | pt | P2 | 5 | 14 | 4 | POR-05, POR-06, POR-13, POR-23, RED-01 |
| AUT-033 | adm | P2 | 14 | 58 | 14 | ADM-01, ADM-08, ADM-02, ADM-04, DA-16, DA-19 |
| AUT-034 | const | P3 | 15 | 52 | 0 | CONST-12 |
| AUT-035 | const | P3 | 15 | 48 | 0 | CONST-12, CONST-02 |
| AUT-036 | const | P3 | 15 | 52 | 0 | CONST-02, CONST-01 |
| AUT-037 | const | P3 | 15 | 54 | 0 | CONST-01 |
| AUT-038 | const | P3 | 15 | 52 | 0 | CONST-01, CONST-10 |
| AUT-039 | const | P3 | 15 | 52 | 0 | CONST-10, CONST-04 |
| AUT-040 | const | P3 | 15 | 48 | 0 | CONST-04, CONST-13 |
| AUT-041 | const | P3 | 15 | 50 | 0 | CONST-13, CONST-23 |
| AUT-042 | const | P3 | 15 | 48 | 0 | CONST-23 |
| AUT-043 | const | P3 | 15 | 48 | 0 | CONST-23, CONST-05 |
| AUT-044 | const | P3 | 15 | 48 | 0 | CONST-05, CONST-07 |
| AUT-045 | const | P3 | 15 | 50 | 0 | CONST-07, CONST-14 |
| AUT-046 | const | P3 | 15 | 56 | 0 | CONST-14, CONST-20 |
| AUT-047 | const | P3 | 15 | 50 | 0 | CONST-20, CONST-09 |
| AUT-048 | const | P3 | 15 | 54 | 0 | CONST-09, CONST-16 |
| AUT-049 | const | P3 | 15 | 52 | 0 | CONST-16, CONST-06 |
| AUT-050 | const | P3 | 15 | 58 | 0 | CONST-06, CONST-11 |
| AUT-051 | const | P3 | 15 | 52 | 0 | CONST-11, CONST-15 |
| AUT-052 | const | P3 | 15 | 48 | 0 | CONST-15, CONST-08 |
| AUT-053 | const | P3 | 15 | 50 | 0 | CONST-08, CONST-17, CONST-18 |
| AUT-054 | const | P3 | 15 | 50 | 0 | CONST-18, CONST-19 |
| AUT-055 | const | P3 | 15 | 54 | 0 | CONST-19, CONST-22 |
| AUT-056 | const | P3 | 15 | 50 | 0 | CONST-22, CONST-03 |
| AUT-057 | const | P3 | 14 | 46 | 0 | CONST-03, CONST-21 |
| AUT-058 | mat | P3 | 15 | 58 | 0 | MAT-01 |
| AUT-059 | mat | P3 | 15 | 58 | 0 | MAT-01, MAT-11 |
| AUT-060 | mat | P3 | 15 | 58 | 0 | MAT-11 |
| AUT-061 | mat | P3 | 15 | 58 | 0 | MAT-11, MAT-12 |
| AUT-062 | mat | P3 | 15 | 60 | 0 | MAT-12, RAC-01 |
| AUT-063 | mat | P3 | 15 | 58 | 0 | RAC-01 |
| AUT-064 | mat | P3 | 15 | 56 | 0 | RAC-01, MAT-03 |
| AUT-065 | mat | P3 | 15 | 60 | 0 | MAT-03, MAT-22 |
| AUT-066 | mat | P3 | 15 | 58 | 0 | MAT-22 |
| AUT-067 | mat | P3 | 15 | 58 | 0 | MAT-04 |
| AUT-068 | mat | P3 | 15 | 58 | 0 | MAT-04, MAT-19 |
| AUT-069 | mat | P3 | 15 | 56 | 0 | MAT-19, MAT-02 |
| AUT-070 | mat | P3 | 15 | 58 | 0 | MAT-02, MAT-07 |
| AUT-071 | mat | P3 | 15 | 60 | 0 | MAT-07, MAT-18 |
| AUT-072 | mat | P3 | 15 | 60 | 0 | MAT-18, MAT-08 |
| AUT-073 | mat | P3 | 15 | 60 | 0 | MAT-08, MAT-20, RAC-11 |
| AUT-074 | mat | P3 | 15 | 60 | 0 | RAC-11, MAT-13 |
| AUT-075 | mat | P3 | 15 | 60 | 0 | MAT-13, RAC-13, RAC-14 |
| AUT-076 | mat | P3 | 15 | 60 | 0 | RAC-14, MAT-09, MAT-10 |
| AUT-077 | mat | P3 | 15 | 60 | 0 | MAT-10, MAT-14, MAT-15 |
| AUT-078 | mat | P3 | 15 | 60 | 0 | MAT-15, MAT-17, RAC-02 |
| AUT-079 | mat | P3 | 15 | 60 | 0 | RAC-02, MAT-21, MAT-05, MAT-06 |
| AUT-080 | mat | P3 | 15 | 60 | 0 | MAT-06, MAT-23, MAT-16, RAC-08 |
| AUT-081 | mat | P3 | 13 | 52 | 0 | RAC-03, RAC-04, RAC-07, RAC-12, MAT-24, RAC-06, RAC-09 |
| AUT-082 | pt | P3 | 15 | 63 | 0 | RED-03 |
| AUT-083 | pt | P3 | 15 | 58 | 0 | RED-03, POR-03 |
| AUT-084 | pt | P3 | 15 | 56 | 0 | POR-03, POR-02 |
| AUT-085 | pt | P3 | 15 | 56 | 0 | POR-15, POR-13 |
| AUT-086 | pt | P3 | 15 | 59 | 0 | POR-13, POR-10 |
| AUT-087 | pt | P3 | 15 | 58 | 0 | POR-10, POR-14 |
| AUT-088 | pt | P3 | 15 | 60 | 0 | POR-14, POR-23 |
| AUT-089 | pt | P3 | 15 | 60 | 0 | POR-23, POR-24 |
| AUT-090 | pt | P3 | 15 | 59 | 0 | POR-11, POR-12 |
| AUT-091 | pt | P3 | 15 | 60 | 0 | POR-12, POR-05 |
| AUT-092 | pt | P3 | 15 | 61 | 0 | POR-05, POR-22, POR-09 |
| AUT-093 | pt | P3 | 15 | 56 | 0 | POR-09, POR-01, POR-06 |
| AUT-094 | pt | P3 | 15 | 60 | 0 | POR-06, POR-16 |
| AUT-095 | pt | P3 | 15 | 61 | 0 | RED-01, RED-02 |
| AUT-096 | pt | P3 | 15 | 58 | 0 | RED-02, POR-07, POR-17 |
| AUT-097 | pt | P3 | 15 | 60 | 0 | POR-18, POR-19, POR-04 |
| AUT-098 | pt | P3 | 15 | 56 | 0 | POR-04, POR-08, POR-21, POR-20 |
| AUT-099 | pt | P3 | 1 | 4 | 0 | POR-20 |
| AUT-100 | adm | P3 | 15 | 51 | 0 | DA-16, ADM-02, ADM-03 |
| AUT-101 | adm | P3 | 15 | 62 | 0 | ADM-03, DA-17, DA-18, ADM-01, ADM-05, ADM-07 |
| AUT-102 | adm | P3 | 15 | 60 | 0 | ADM-07, ADM-08, DA-22, DA-23, DA-26, DA-27, ADM-04, ADM-11, AP-13, AP-14 |
| AUT-103 | adm | P3 | 3 | 12 | 0 | DA-21, DA-24, DA-25 |
| AUT-104 | inf | P3 | 15 | 60 | 0 | INF-24, INF-03 |
| AUT-105 | inf | P3 | 15 | 60 | 0 | INF-03, INF-04, INF-05 |
| AUT-106 | inf | P3 | 15 | 60 | 0 | INF-05, INF-18 |
| AUT-107 | inf | P3 | 15 | 60 | 0 | INF-20, INF-01 |
| AUT-108 | inf | P3 | 15 | 60 | 0 | INF-02, INF-15, INF-14 |
| AUT-109 | inf | P3 | 15 | 60 | 0 | INF-14, INF-19, INF-25 |
| AUT-110 | inf | P3 | 15 | 60 | 0 | INF-25, INF-21, INF-22, INF-23 |
| AUT-111 | inf | P3 | 8 | 32 | 0 | INF-23, INF-16, INF-17, INF-12 |

IDs exatos em plano.json e questoes-priorizadas.csv. Não há validação semântica dos comentários nesta etapa.
