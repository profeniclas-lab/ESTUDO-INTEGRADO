/** Fase 2E.2 INFO — origem 09, itens 1–12. */
export const EDITORIAL_01 = {
  "Q-REAL-INF-QC-4464995-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4464995-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-001",
      "topic": "Somente $G$1 fixa coluna e linha do desconto",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma planilha, a coluna B contém o preço unitário de cada produto e a coluna C, a quantidade adquirida. Na célula G1 foi informado um desconto de 8%, que devera ser aplicado a todos os produtos. Na célula D2 será inserida uma fórmula para calcular o valor total após o desconto, e essa fórmula será posteriormente copiada para as linhas seguintes. Qual fórmula mantém a célula do desconto fixa durante a cópia e permite que preço e quantidade sejam alterados conforme cada linha?",
      "options": [
        "=$B$2*$C$2*(1-8G$1)",
        "=B2*C2*(1-G1)",
        "=B2*C2*(1-$G$1)",
        "=B2*C2*(1-$G2)"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “=$B$2*$C$2*(1-8G$1)” não atende ao conceito ou ao resultado exigido. Misturar endereços relativos e absolutos ao copiar fórmulas.",
        "Incorreta: a alternativa “=B2*C2*(1-G1)” não atende ao conceito ou ao resultado exigido. Misturar endereços relativos e absolutos ao copiar fórmulas.",
        "Correta: Somente $G$1 fixa coluna e linha do desconto; B2 e C2 continuam relativas, acompanhando cada linha.",
        "Incorreta: a alternativa “=B2*C2*(1-$G2)” não atende ao conceito ou ao resultado exigido. Misturar endereços relativos e absolutos ao copiar fórmulas."
      ],
      "explanation": "Somente $G$1 fixa coluna e linha do desconto; B2 e C2 continuam relativas, acompanhando cada linha.",
      "concept": "Somente $G$1 fixa coluna e linha do desconto; B2 e C2 continuam relativas, acompanhando cada linha.",
      "trap": "Misturar endereços relativos e absolutos ao copiar fórmulas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Somente $G$1 fixa coluna e linha do desconto; B2 e C2 continuam relativas, acompanhando cada linha.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "INTEGRI",
      "orgao": "Prefeitura de Serra Negra - SP",
      "ano": 2026,
      "prova": "INTEGRI - 2026 - Prefeitura de Serra Negra - SP - Guarda Civil Municipal – 3ª Classe (Masculino/Feminino)",
      "numeroQuestao": "QConcursos Q4464995",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4464995",
        "banca": "INTEGRI",
        "orgao": "Prefeitura de Serra Negra - SP",
        "ano": 2026,
        "provaConformePDF": "INTEGRI - 2026 - Prefeitura de Serra Negra - SP - Guarda Civil Municipal – 3ª Classe (Masculino/Feminino)",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "C",
        "resolucaoIndex": 2,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Os cifrões em $B$2 e $C$2 congelam preço e quantidade da primeira linha, impedindo a atualização para cada produto. Além disso, 8G$1 não é uma expressão válida de multiplicação no Excel.",
      "Na linha 2, G1 pode fornecer o desconto correto, mas ao copiar para D3 a referência relativa passa a G2. A taxa única de 8% deve permanecer em G1.",
      "B2*C2 calcula preço vezes quantidade; (1-$G$1) aplica o fator 0,92. Ao copiar para D3, B2 e C2 tornam-se B3 e C3, enquanto $G$1 permanece inalterada.",
      "$G2 fixa apenas a coluna G, e a linha continua relativa. Já na fórmula de D2 aponta para G2, não para G1; na cópia seguinte apontará para G3."
    ]
  },
  "Q-REAL-INF-QC-4463271-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4463271-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "SOMASE soma B2=15, B4=12 e B6=23, cujos setores em A são Administrativo: total 50.",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma planilha do Microsoft Excel, um servidor registra a quantidade de materiais distribuídos entre diferentes setores. Os dados foram organizados da seguinte forma: Na célula B8, foi inserida a fórmula: =SOMASE(A2:A6;\"Administrativo\";B2:B6) Considerando os dados apresentados e o funcionamento da função SOMASE, qual valor será exibido na célula B8?",
      "options": [
        "38",
        "50",
        "35",
        "88",
        "45"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “38” não atende ao conceito ou ao resultado exigido. Somar todas as linhas ou confundir contagem de ocorrências com soma de quantidades.",
        "Correta: SOMASE soma B2=15, B4=12 e B6=23, cujos setores em A são Administrativo: total 50.",
        "Incorreta: a alternativa “35” não atende ao conceito ou ao resultado exigido. Somar todas as linhas ou confundir contagem de ocorrências com soma de quantidades.",
        "Incorreta: a alternativa “88” não atende ao conceito ou ao resultado exigido. Somar todas as linhas ou confundir contagem de ocorrências com soma de quantidades.",
        "Incorreta: a alternativa “45” não atende ao conceito ou ao resultado exigido. Somar todas as linhas ou confundir contagem de ocorrências com soma de quantidades."
      ],
      "explanation": "SOMASE soma B2=15, B4=12 e B6=23, cujos setores em A são Administrativo: total 50.",
      "concept": "SOMASE soma B2=15, B4=12 e B6=23, cujos setores em A são Administrativo: total 50.",
      "trap": "Somar todas as linhas ou confundir contagem de ocorrências com soma de quantidades.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: SOMASE soma B2=15, B4=12 e B6=23, cujos setores em A são Administrativo: total 50.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IGEDUC",
      "orgao": "Prefeitura de Porto Calvo - AL",
      "ano": 2026,
      "prova": "IGEDUC - 2026 - Prefeitura de Porto Calvo - AL - Guarda Civil Municipal",
      "numeroQuestao": "QConcursos Q4463271",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4463271",
        "banca": "IGEDUC",
        "orgao": "Prefeitura de Porto Calvo - AL",
        "ano": 2026,
        "provaConformePDF": "IGEDUC - 2026 - Prefeitura de Porto Calvo - AL - Guarda Civil Municipal",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "B",
        "resolucaoIndex": 1,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental.",
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-09/excel_somase_q4463271.png",
          "alt": "Tabela com setores Administrativo, Atendimento e Financeiro, e quantidades em B2:B6.",
          "obrigatoria": true,
          "legenda": "Figura da questão extraída do PDF de resultados fornecido pelo usuário."
        }
      ]
    },
    "optionComments": [
      "A soma de 15 e 23 é 38, mas deixa de incluir os 12 materiais registrados na linha 4, cujo setor também é Administrativo.",
      "SOMASE compara A2:A6 com o texto Administrativo e soma os valores correspondentes de B2:B6. As linhas 2, 4 e 6 contribuem com 15+12+23=50.",
      "O valor 35 pode ser obtido por 12+23, deixando de considerar B2=15. Todas as linhas que atendem ao critério devem participar da soma.",
      "A função não totaliza indiscriminadamente a coluna B: somente as linhas em que a coluna A corresponde a Administrativo entram no cálculo. O total desses registros é 50, não 88.",
      "45 não corresponde à soma das três quantidades associadas ao setor Administrativo: 15, 12 e 23. O critério seleciona linhas inteiras correspondentes, não um limite numérico."
    ]
  },
  "Q-REAL-INF-QC-4462360-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4462360-L09",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-002",
      "topic": "A média de cada aluno usa a linha correspondente: (C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3.",
      "type": "classica",
      "difficulty": "media",
      "stem": "Observe a planilha abaixo. Qual alternativa apresenta, respectivamente, as fórmulas para calcular a média aritmética das três notas de João, Maria e José? Assinale a alternativa correta.",
      "options": [
        "=(C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3",
        "=(C5+D5+E5)/3, (C5+D5+E5)/3 e (C5+D5+E5)/3",
        "=C5+D6+E7/3, C5+D6+E7/3 e C5+D6+E7/3",
        "=C5+D5+E5, C6+D6+E6 e C7+D7+E7"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A média de cada aluno usa a linha correspondente: (C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3.",
        "Incorreta: a alternativa “=(C5+D5+E5)/3, (C5+D5+E5)/3 e (C5+D5+E5)/3” não atende ao conceito ou ao resultado exigido. Aplicar o cálculo sempre na primeira linha ou esquecer divisão pelo número de notas.",
        "Incorreta: a alternativa “=C5+D6+E7/3, C5+D6+E7/3 e C5+D6+E7/3” não atende ao conceito ou ao resultado exigido. Aplicar o cálculo sempre na primeira linha ou esquecer divisão pelo número de notas.",
        "Incorreta: a alternativa “=C5+D5+E5, C6+D6+E6 e C7+D7+E7” não atende ao conceito ou ao resultado exigido. Aplicar o cálculo sempre na primeira linha ou esquecer divisão pelo número de notas."
      ],
      "explanation": "A média de cada aluno usa a linha correspondente: (C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3.",
      "concept": "A média de cada aluno usa a linha correspondente: (C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3.",
      "trap": "Aplicar o cálculo sempre na primeira linha ou esquecer divisão pelo número de notas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: A média de cada aluno usa a linha correspondente: (C5+D5+E5)/3, (C6+D6+E6)/3 e (C7+D7+E7)/3.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IBPTEC",
      "orgao": "Prefeitura de Valença - RJ",
      "ano": 2026,
      "prova": "IBPTEC - 2026 - Prefeitura de Valença - RJ - Guarda Municipal",
      "numeroQuestao": "QConcursos Q4462360",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4462360",
        "banca": "IBPTEC",
        "orgao": "Prefeitura de Valença - RJ",
        "ano": 2026,
        "provaConformePDF": "IBPTEC - 2026 - Prefeitura de Valença - RJ - Guarda Municipal",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "A",
        "resolucaoIndex": 0,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-22-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental.",
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-09/excel_medias_q4462360.png",
          "alt": "Planilha de notas de João, Maria e José com colunas C, D e E.",
          "obrigatoria": true,
          "legenda": "Figura da questão extraída do PDF de resultados fornecido pelo usuário."
        }
      ]
    },
    "optionComments": [
      "Cada aluno ocupa uma linha: João na 5, Maria na 6 e José na 7. Somam-se as três células da própria linha e divide-se o resultado por três; os parênteses garantem essa ordem.",
      "A mesma expressão (C5+D5+E5)/3 calcula três vezes a média de João. Maria e José exigem referências às linhas 6 e 7, respectivamente.",
      "C5+D6+E7 mistura notas de alunos diferentes. Além disso, sem parênteses, a divisão por três afeta somente E7, devido à precedência da divisão sobre a adição.",
      "Somar C5+D5+E5 e as demais linhas calcula o total de notas de cada aluno, não sua média. Para três notas, é necessário dividir cada soma por três."
    ]
  },
  "Q-REAL-INF-QC-4462359-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4462359-L09",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-001",
      "topic": "I é falsa porque colunas usam letras e linhas usam números",
      "type": "classica",
      "difficulty": "media",
      "stem": "Sobre planilhas eletrônicas, é correto afirmar que; I - As células são identificadas com a combinação de números para colunas e letras para linhas, padrão adotado pela Microsoft para facilitar a leitura das planilhas. II - Levando em consideração que o valor da célula A2 seja 10 e A3 20, o resultado da soma de =SOMA(A2:A3;30), será 60. III - Realiza operações matemáticas simples e complexas usando fórmulas e funções como SOMA, MÉDIA e SE. Assinale a alternativa correta:",
      "options": [
        "As sentenças I e III estão corretas.",
        "As sentenças II e III estão corretas.",
        "As sentenças I e II estão corretas.",
        "As sentenças I, II e III estão corretas."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “As sentenças I e III estão corretas.” não atende ao conceito ou ao resultado exigido. Inverter colunas e linhas ao identificar endereços de células.",
        "Correta: I é falsa porque colunas usam letras e linhas usam números; II é verdadeira pois 10+20+30=60; III é verdadeira sobre fórmulas e funções.",
        "Incorreta: a alternativa “As sentenças I e II estão corretas.” não atende ao conceito ou ao resultado exigido. Inverter colunas e linhas ao identificar endereços de células.",
        "Incorreta: a alternativa “As sentenças I, II e III estão corretas.” não atende ao conceito ou ao resultado exigido. Inverter colunas e linhas ao identificar endereços de células."
      ],
      "explanation": "I é falsa porque colunas usam letras e linhas usam números; II é verdadeira pois 10+20+30=60; III é verdadeira sobre fórmulas e funções.",
      "concept": "I é falsa porque colunas usam letras e linhas usam números; II é verdadeira pois 10+20+30=60; III é verdadeira sobre fórmulas e funções.",
      "trap": "Inverter colunas e linhas ao identificar endereços de células.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: I é falsa porque colunas usam letras e linhas usam números; II é verdadeira pois 10+20+30=60; III é verdadeira sobre fórmulas e funções.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IBPTEC",
      "orgao": "Prefeitura de Valença - RJ",
      "ano": 2026,
      "prova": "IBPTEC - 2026 - Prefeitura de Valença - RJ - Guarda Municipal",
      "numeroQuestao": "QConcursos Q4462359",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4462359",
        "banca": "IBPTEC",
        "orgao": "Prefeitura de Valença - RJ",
        "ano": 2026,
        "provaConformePDF": "IBPTEC - 2026 - Prefeitura de Valença - RJ - Guarda Municipal",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "B",
        "resolucaoIndex": 1,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-22-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "III é verdadeira: planilhas usam fórmulas e funções. I é falsa porque no padrão A1 as colunas são identificadas por letras e as linhas por números, não o inverso.",
      "II é verdadeira: SOMA(A2:A3;30) soma 10+20+30=60. III também é verdadeira: SOMA totaliza, MÉDIA calcula média aritmética e SE avalia condições. I inverte letras e números.",
      "II calcula corretamente 60, mas I troca a identificação das linhas e colunas. No padrão A1, A designa a coluna e 2 designa a linha em A2.",
      "A inclusão de I invalida o conjunto: no padrão de referência A1 do Excel, colunas usam letras e linhas usam números. O padrão alternativo L1C1 não torna verdadeira a descrição de I."
    ]
  },
  "Q-REAL-INF-QC-4461956-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4461956-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-004",
      "topic": "Tabela Dinâmica consolida, resume e cruza registros para visualizar padrões, tendências e totais.",
      "type": "classica",
      "difficulty": "media",
      "stem": "No aplicativo Microsoft Excel® 2010 (configuração padrão, em português do Brasil), um recurso que possibilita calcular, resumir e analisar os dados que permitem ao usuário ver comparações, padrões e tendências dos dados é:",
      "options": [
        "tabela dinâmica.",
        "filtro.",
        "segmentação de dados.",
        "janela de inspeção."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Tabela Dinâmica consolida, resume e cruza registros para visualizar padrões, tendências e totais.",
        "Incorreta: a alternativa “filtro.” não atende ao conceito ou ao resultado exigido. Confundir filtro ou inspeção com sumarização multidimensional dos dados.",
        "Incorreta: a alternativa “segmentação de dados.” não atende ao conceito ou ao resultado exigido. Confundir filtro ou inspeção com sumarização multidimensional dos dados.",
        "Incorreta: a alternativa “janela de inspeção.” não atende ao conceito ou ao resultado exigido. Confundir filtro ou inspeção com sumarização multidimensional dos dados."
      ],
      "explanation": "Tabela Dinâmica consolida, resume e cruza registros para visualizar padrões, tendências e totais.",
      "concept": "Tabela Dinâmica consolida, resume e cruza registros para visualizar padrões, tendências e totais.",
      "trap": "Confundir filtro ou inspeção com sumarização multidimensional dos dados.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Tabela Dinâmica consolida, resume e cruza registros para visualizar padrões, tendências e totais.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "ACEP",
      "orgao": "Prefeitura de Aracati - CE",
      "ano": 2019,
      "prova": "ACEP - 2019 - Prefeitura de Aracati - CE - Cuidador Educacional",
      "numeroQuestao": "QConcursos Q4461956",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4461956",
        "banca": "ACEP",
        "orgao": "Prefeitura de Aracati - CE",
        "ano": 2019,
        "provaConformePDF": "ACEP - 2019 - Prefeitura de Aracati - CE - Cuidador Educacional",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "A",
        "resolucaoIndex": 0,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-004",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Tabela Dinâmica agrega registros por campos, permitindo somar, contar, calcular médias e cruzar categorias sem criar manualmente uma fórmula para cada combinação. É apropriada para resumir e comparar dados.",
      "Filtro restringe as linhas visíveis segundo critérios, como setor ou data. Embora ajude a explorar registros, não cria por si uma estrutura de agregação e cruzamento de categorias.",
      "Segmentação de dados apresenta controles visuais para filtrar Tabelas Dinâmicas e, conforme a versão, outras estruturas. Ela seleciona categorias; a consolidação dos valores cabe à tabela associada.",
      "Janela de inspeção monitora valores e fórmulas de células escolhidas, inclusive quando não estão visíveis. Não é a ferramenta de agrupamento e resumo multidimensional pedida."
    ]
  },
  "Q-REAL-INF-QC-4461955-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4461955-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "SOMASE(A:A",
      "type": "classica",
      "difficulty": "media",
      "stem": "Considere a planilha abaixo, no aplicativo Microsoft Excel® 2010 (configuração padrão, em português do Brasil), que realiza um levantamento específico sobre salários de uma empresa. Neste levantamento, foi solicitado o cálculo da média de todos os salários maiores que R$ 1.200,00, conforme mostrado no exemplo. A fórmula que gerou o valor da célula D1 é:",
      "options": [
        "MÉDIA.SE(A:A;\">1200\")/CONT.SE(A:A;\">1200\").",
        "SOMA(A:A;\">1200\")/CONTAR(A:A;\">1200\").",
        "SOMASE(A:A;\">1200\")/CONT.SE(A:A;\">1200\").",
        "SOMA(A:A)/CONTAR(A:A;\">1200\")."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “MÉDIA.SE(A:A;\">1200\")/CONT.SE(A:A;\">1200\").” não atende ao conceito ou ao resultado exigido. Dividir a média pelo número de valores novamente ou usar SOMA sem condição.",
        "Incorreta: a alternativa “SOMA(A:A;\">1200\")/CONTAR(A:A;\">1200\").” não atende ao conceito ou ao resultado exigido. Dividir a média pelo número de valores novamente ou usar SOMA sem condição.",
        "Correta: SOMASE(A:A;\">1200\") soma salários acima do limite; CONT.SE(A:A;\">1200\") conta essas ocorrências; divisão fornece sua média.",
        "Incorreta: a alternativa “SOMA(A:A)/CONTAR(A:A;\">1200\").” não atende ao conceito ou ao resultado exigido. Dividir a média pelo número de valores novamente ou usar SOMA sem condição."
      ],
      "explanation": "SOMASE(A:A;\">1200\") soma salários acima do limite; CONT.SE(A:A;\">1200\") conta essas ocorrências; divisão fornece sua média.",
      "concept": "SOMASE(A:A;\">1200\") soma salários acima do limite; CONT.SE(A:A;\">1200\") conta essas ocorrências; divisão fornece sua média.",
      "trap": "Dividir a média pelo número de valores novamente ou usar SOMA sem condição.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: SOMASE(A:A;\">1200\") soma salários acima do limite; CONT.SE(A:A;\">1200\") conta essas ocorrências; divisão fornece sua média.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "ACEP",
      "orgao": "Prefeitura de Aracati - CE",
      "ano": 2019,
      "prova": "ACEP - 2019 - Prefeitura de Aracati - CE - Cuidador Educacional",
      "numeroQuestao": "QConcursos Q4461955",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4461955",
        "banca": "ACEP",
        "orgao": "Prefeitura de Aracati - CE",
        "ano": 2019,
        "provaConformePDF": "ACEP - 2019 - Prefeitura de Aracati - CE - Cuidador Educacional",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "C",
        "resolucaoIndex": 2,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental.",
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-09/excel_salarios_q4461955.png",
          "alt": "Planilha de salários com valores na coluna A e resultado da média em D1.",
          "obrigatoria": true,
          "legenda": "Figura da questão extraída do PDF de resultados fornecido pelo usuário."
        }
      ]
    },
    "optionComments": [
      "MÉDIASE já calcularia a média dos salários que atendem ao critério; dividir essa média novamente pela contagem produz valor incorreto. Além disso, a grafia MÉDIA.SE não é a usual no Excel pt-BR.",
      "SOMA não interpreta a cadeia \">1200\" como filtro da coluna, e CONTAR não é a função condicional pedida. Para selecionar apenas salários acima do limite, são necessárias SOMASE e CONT.SE.",
      "SOMASE(A:A;\">1200\") soma apenas os salários superiores a 1.200, enquanto CONT.SE(A:A;\">1200\") conta essas células. Dividir a soma pela contagem calcula a média condicionada; pressupõe ao menos um salário elegível.",
      "SOMA(A:A) inclui salários abaixo ou iguais ao limite. Mesmo que a contagem fosse condicionada, numerador e denominador deveriam considerar exatamente o mesmo subconjunto de salários."
    ]
  },
  "Q-REAL-INF-QC-4460375-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4460375-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "A função DIAS calcula diferença em dias entre datas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Sobre as funções do Excel, é INCORRETO afirmar que a função",
      "options": [
        "SOMA é usada para somar os valores nas células.",
        "SE é usada para retornar um valor, se uma condição for verdadeira e outro valor se for falsa.",
        "PROC é usada, quando for necessário analisar uma única linha ou coluna e localizar um valor na mesma posição, em uma segunda linha ou coluna.",
        "CORRESP procura um item em um intervalo de células e, em seguida, retorna à posição relativa do item no intervalo.",
        "DIAS serve para retornar o número de série sequencial que representa uma data particular."
      ],
      "answer": 4,
      "optionComments": [
        "Incorreta: a alternativa “SOMA é usada para somar os valores nas células.” não atende ao conceito ou ao resultado exigido. Confundir DIAS com DATA e dias transcorridos com número serial da data.",
        "Incorreta: a alternativa “SE é usada para retornar um valor, se uma condição for verdadeira e outro valor se for falsa.” não atende ao conceito ou ao resultado exigido. Confundir DIAS com DATA e dias transcorridos com número serial da data.",
        "Incorreta: a alternativa “PROC é usada, quando for necessário analisar uma única linha ou coluna e localizar um valor na mesma…” não atende ao conceito ou ao resultado exigido. Confundir DIAS com DATA e dias transcorridos com número serial da data.",
        "Incorreta: a alternativa “CORRESP procura um item em um intervalo de células e, em seguida, retorna à posição relativa do item…” não atende ao conceito ou ao resultado exigido. Confundir DIAS com DATA e dias transcorridos com número serial da data.",
        "Correta: A função DIAS calcula diferença em dias entre datas; não produz o número serial de uma data, função associada à DATA."
      ],
      "explanation": "A função DIAS calcula diferença em dias entre datas; não produz o número serial de uma data, função associada à DATA.",
      "concept": "A função DIAS calcula diferença em dias entre datas; não produz o número serial de uma data, função associada à DATA.",
      "trap": "Confundir DIAS com DATA e dias transcorridos com número serial da data.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: A função DIAS calcula diferença em dias entre datas; não produz o número serial de uma data, função associada à DATA.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "UPENET/IAUPE",
      "orgao": "Prefeitura de Caetés - PE",
      "ano": 2018,
      "prova": "UPENET/IAUPE - 2018 - Prefeitura de Caetés - PE - Assistente Administrativo Educacional",
      "numeroQuestao": "QConcursos Q4460375",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4460375",
        "banca": "UPENET/IAUPE",
        "orgao": "Prefeitura de Caetés - PE",
        "ano": 2018,
        "provaConformePDF": "UPENET/IAUPE - 2018 - Prefeitura de Caetés - PE - Assistente Administrativo Educacional",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "E",
        "resolucaoIndex": 4,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "SOMA adiciona números fornecidos como argumentos ou contidos em intervalos, por exemplo =SOMA(A1:A5). A descrição é verdadeira e, por isso, não é a afirmação incorreta solicitada.",
      "SE avalia um teste lógico e retorna um resultado se verdadeiro e outro se falso. Por exemplo, =SE(A1>=7;\"Aprovado\";\"Rever\"). A descrição está correta.",
      "PROC, na forma vetorial, procura um valor em uma linha ou coluna e devolve o valor na posição correspondente de outro vetor. A busca aproximada exige observar a ordenação dos dados.",
      "CORRESP devolve a posição relativa de um item no intervalo, não seu conteúdo. Por exemplo, =CORRESP(\"Ana\";A2:A10;0) busca correspondência exata. A definição está correta.",
      "DIAS(data_final;data_inicial) calcula a diferença em dias entre duas datas. DATA(ano;mês;dia) produz uma data representada internamente por número serial. Portanto a descrição de DIAS está incorreta."
    ]
  },
  "Q-REAL-INF-QC-4459972-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4459972-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "SOMA(B2:B10) automatiza a totalização",
      "type": "classica",
      "difficulty": "media",
      "stem": "No desempenho de suas atividades em uma secretaria municipal, um auxiliar administrativo foi encarregado de preparar um relatório mensal de despesas e elaborar uma comunicação interna destinada à chefia do setor. Para consolidar as informações financeiras, utilizou uma planilha eletrônica na qual os valores referentes às despesas estão registrados nas células B2 a B10, sendo necessário calcular o total do período e organizar os dados para apresentação. Paralelamente, ao redigir a comunicação interna em um processador de textos, identificou erros de digitação, diferenças na apresentação dos parágrafos e inconsistências na formatação, que poderiam comprometer a clareza e a uniformidade do documento. Considerando os recursos básicos das planilhas eletrônicas e dos processadores de textos, assinale a alternativa que apresenta corretamente os procedimentos que podem ser adotados para executar essas tarefas.",
      "options": [
        "A formatação das células como valores monetários assegura que todos os cálculos da planilha estejam corretos, independentemente das fórmulas utilizadas ou dos dados inseridos.",
        "A soma dos valores deve ser calculada manualmente, pois as planilhas eletrônicas destinam-se principalmente à organização visual dos dados, e não à realização de operações matemáticas.",
        "A correção ortográfica do processador de textos garante a exatidão dos valores financeiros e substitui a necessidade de conferir os dados utilizados na elaboração do relatório.",
        "A utilização de um modelo de documento dispensa a revisão do conteúdo e a conferência dos dados, desde que o arquivo mantenha a formatação previamente estabelecida.",
        "A função de soma pode ser utilizada para totalizar os valores do intervalo B2:B10, enquanto os recursos de revisão e formatação do processador de textos auxiliam na correção e na padronização da comunicação."
      ],
      "answer": 4,
      "optionComments": [
        "Incorreta: a alternativa “A formatação das células como valores monetários assegura que todos os cálculos da planilha estejam …” não atende ao conceito ou ao resultado exigido. Achar que formatação garante cálculo ou que a revisão dispensa verificação humana.",
        "Incorreta: a alternativa “A soma dos valores deve ser calculada manualmente, pois as planilhas eletrônicas destinam-se princip…” não atende ao conceito ou ao resultado exigido. Achar que formatação garante cálculo ou que a revisão dispensa verificação humana.",
        "Incorreta: a alternativa “A correção ortográfica do processador de textos garante a exatidão dos valores financeiros e substit…” não atende ao conceito ou ao resultado exigido. Achar que formatação garante cálculo ou que a revisão dispensa verificação humana.",
        "Incorreta: a alternativa “A utilização de um modelo de documento dispensa a revisão do conteúdo e a conferência dos dados, des…” não atende ao conceito ou ao resultado exigido. Achar que formatação garante cálculo ou que a revisão dispensa verificação humana.",
        "Correta: SOMA(B2:B10) automatiza a totalização; a revisão ortográfica e a formatação melhoram a qualidade do comunicado sem substituir conferência dos dados."
      ],
      "explanation": "SOMA(B2:B10) automatiza a totalização; a revisão ortográfica e a formatação melhoram a qualidade do comunicado sem substituir conferência dos dados.",
      "concept": "SOMA(B2:B10) automatiza a totalização; a revisão ortográfica e a formatação melhoram a qualidade do comunicado sem substituir conferência dos dados.",
      "trap": "Achar que formatação garante cálculo ou que a revisão dispensa verificação humana.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: SOMA(B2:B10) automatiza a totalização; a revisão ortográfica e a formatação melhoram a qualidade do comunicado sem substituir conferência dos dados.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "AMAUC",
      "orgao": "Prefeitura de Jaborá - SC",
      "ano": 2026,
      "prova": "AMAUC - 2026 - Prefeitura de Jaborá - SC - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4459972",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4459972",
        "banca": "AMAUC",
        "orgao": "Prefeitura de Jaborá - SC",
        "ano": 2026,
        "provaConformePDF": "AMAUC - 2026 - Prefeitura de Jaborá - SC - Auxiliar Administrativo",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "E",
        "resolucaoIndex": 4,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Formato monetário controla como um número é exibido, como símbolo de moeda e casas decimais. Não corrige referência equivocada, dado incorreto ou fórmula inadequada.",
      "Planilhas são projetadas para cálculos automatizados, além de organização visual. A função SOMA(B2:B10) totaliza o intervalo sem exigir que cada parcela seja adicionada manualmente.",
      "O corretor ortográfico identifica possíveis erros de escrita, não valida valores financeiros contra seus documentos de origem. Conferir os dados permanece indispensável.",
      "Modelos oferecem estilos e estrutura predefinidos, mas não verificam exatidão das informações inseridas. O documento ainda precisa de revisão de conteúdo e apresentação.",
      "SOMA(B2:B10) calcula a despesa total. Revisão ortográfica ajuda a identificar erros de escrita, e estilos e formatação padronizam parágrafos; a conferência dos valores continua necessária."
    ]
  },
  "Q-REAL-INF-QC-4459957-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4459957-L09",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-005",
      "topic": "I e II são verdadeiras",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma unidade administrativa municipal, um auxiliar precisa executar três tarefas: elaborar uma planilha para acompanhar despesas, encaminhar um relatório por correio eletrônico e revisar um documento antes de enviá-lo a outro setor. Durante a execução, percebe que alguns valores da planilha não estão sendo totalizados corretamente e que o relatório contém informações que não devem ser compartilhadas com todos os destinatários inicialmente previstos. Analise as afirmativas a seguir. I. Em uma planilha eletrônica, a utilização de fórmulas permite automatizar cálculos e atualizar resultados quando os valores de referência são alterados, desde que as fórmulas e os intervalos estejam corretamente configurados. II. Em um processador de textos, os recursos de revisão e formatação podem contribuir para a correção do documento e para a padronização de sua apresentação antes do encaminhamento. III. No envio de correio eletrônico, a inclusão de todos os servidores no campo de cópia é recomendável sempre que o assunto envolver a administração municipal, pois amplia a transparência e elimina riscos de compartilhamento indevido. IV. Antes de encaminhar arquivos pela internet, o auxiliar deve verificar os destinatários, os anexos e a pertinência das informações compartilhadas, observando os procedimentos de segurança e de acesso aplicáveis. Assinale a alternativa correta.",
      "options": [
        "Apenas as afirmativas I e II estão corretas.",
        "Apenas as afirmativas II e IV estão corretas.",
        "Apenas as afirmativas I, II e IV estão corretas.",
        "Apenas as afirmativas I e III estão corretas.",
        "As afirmativas I, II, III e IV estão corretas."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “Apenas as afirmativas I e II estão corretas.” não atende ao conceito ou ao resultado exigido. Confundir transparência com distribuição irrestrita de informações institucionais.",
        "Incorreta: a alternativa “Apenas as afirmativas II e IV estão corretas.” não atende ao conceito ou ao resultado exigido. Confundir transparência com distribuição irrestrita de informações institucionais.",
        "Correta: I e II são verdadeiras; III é falsa porque copiar todos os servidores viola a minimização de compartilhamento; IV é verdadeira ao conferir destinatários e anexos.",
        "Incorreta: a alternativa “Apenas as afirmativas I e III estão corretas.” não atende ao conceito ou ao resultado exigido. Confundir transparência com distribuição irrestrita de informações institucionais.",
        "Incorreta: a alternativa “As afirmativas I, II, III e IV estão corretas.” não atende ao conceito ou ao resultado exigido. Confundir transparência com distribuição irrestrita de informações institucionais."
      ],
      "explanation": "I e II são verdadeiras; III é falsa porque copiar todos os servidores viola a minimização de compartilhamento; IV é verdadeira ao conferir destinatários e anexos.",
      "concept": "I e II são verdadeiras; III é falsa porque copiar todos os servidores viola a minimização de compartilhamento; IV é verdadeira ao conferir destinatários e anexos.",
      "trap": "Confundir transparência com distribuição irrestrita de informações institucionais.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: I e II são verdadeiras; III é falsa porque copiar todos os servidores viola a minimização de compartilhamento; IV é verdadeira ao conferir destinatários e anexos.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "AMAUC",
      "orgao": "Prefeitura de Jaborá - SC",
      "ano": 2026,
      "prova": "AMAUC - 2026 - Prefeitura de Jaborá - SC - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4459957",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4459957",
        "banca": "AMAUC",
        "orgao": "Prefeitura de Jaborá - SC",
        "ano": 2026,
        "provaConformePDF": "AMAUC - 2026 - Prefeitura de Jaborá - SC - Auxiliar Administrativo",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "C",
        "resolucaoIndex": 2,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-14-005",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "I e II são verdadeiras: fórmulas recalculam resultados e recursos de revisão melhoram documentos. IV também é verdadeira, pois conferir destinatários e anexos reduz envio indevido.",
      "II e IV são verdadeiras, mas I também: fórmulas corretamente construídas podem atualizar os resultados quando os valores referenciados mudam, conforme o modo de cálculo.",
      "I descreve automação por fórmulas; II descreve revisão e padronização textual; IV exige conferência e respeito às permissões. III é falsa porque copiar indiscriminadamente amplia exposição de informações.",
      "I é verdadeira, mas III é falsa: enviar a todos os servidores não elimina risco e pode divulgar dados sem necessidade. II e IV também descrevem práticas adequadas.",
      "A inclusão de III torna o conjunto incorreto. Transparência administrativa não autoriza compartilhar indiscriminadamente informação restrita; é preciso observar finalidade, acesso autorizado e destinatários necessários."
    ]
  },
  "Q-REAL-INF-QC-4459666-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4459666-L09",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-003",
      "topic": "Para mostrar R$ 527,20, Formatar Células > Moeda permite definir duas casas decimais, sem alterar o valor numérico ",
      "type": "classica",
      "difficulty": "media",
      "stem": "No campo B15 de uma planilha Microsoft EXCEL (na versão EXCEL 2010 em português), ao colar um valor “527,20” (sem aspas) copiado de um site na Internet, mesmo após a formatação do campo B15 como “MOEDA”, foi exibido o conteúdo “R$ 527,2” (sem aspas). Se o usuário deseja exibir o valor “R$ 527,20” nesse campo, qual das seguintes opções é a CORRETA?",
      "options": [
        "No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no campo correspondente - nesse caso, no campo B15 – na Guia “Colar Especial” escolher a opção “Colar exatamente como selecionado”.",
        "No menu suspenso “Formatar Células” selecionado normalmente com o botão direito do mouse clicado no campo correspondente - nesse caso, no campo B15 – na Guia “Dinheiro” escolher a opção “Colar exatamente como selecionado”.",
        "No menu suspenso “Formatar Células” selecionado normalmente com o botão direito do mouse clicado no campo correspondente - nesse caso, no campo B15 – na Guia “Moeda” escolher a quantidade de casas decimais – neste caso – 02 (duas) casas decimais.",
        "No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no campo correspondente - nesse caso, no campo B15 – na Guia “Colar Especial” escolher a quantidade de casas decimais – neste caso – 02 (duas) casas decimais.",
        "No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no campo correspondente - nesse caso, no campo B15 – na Guia “Colar Especial” escolher a opção “Formatar como dado copiado da Internet”."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no…” não atende ao conceito ou ao resultado exigido. Confundir a formatação visual com o procedimento de colar conteúdo.",
        "Incorreta: a alternativa “No menu suspenso “Formatar Células” selecionado normalmente com o botão direito do mouse clicado no …” não atende ao conceito ou ao resultado exigido. Confundir a formatação visual com o procedimento de colar conteúdo.",
        "Correta: Para mostrar R$ 527,20, Formatar Células > Moeda permite definir duas casas decimais, sem alterar o valor numérico subjacente.",
        "Incorreta: a alternativa “No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no…” não atende ao conceito ou ao resultado exigido. Confundir a formatação visual com o procedimento de colar conteúdo.",
        "Incorreta: a alternativa “No menu suspenso “Opções de Colagem” selecionado normalmente com o botão direito do mouse clicado no…” não atende ao conceito ou ao resultado exigido. Confundir a formatação visual com o procedimento de colar conteúdo."
      ],
      "explanation": "Para mostrar R$ 527,20, Formatar Células > Moeda permite definir duas casas decimais, sem alterar o valor numérico subjacente.",
      "concept": "Para mostrar R$ 527,20, Formatar Células > Moeda permite definir duas casas decimais, sem alterar o valor numérico subjacente.",
      "trap": "Confundir a formatação visual com o procedimento de colar conteúdo.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Para mostrar R$ 527,20, Formatar Células > Moeda permite definir duas casas decimais, sem alterar o valor numérico subjacente.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "UPENET/IAUPE",
      "orgao": "Prefeitura de Caetés - PE",
      "ano": 2018,
      "prova": "UPENET/IAUPE - 2018 - Prefeitura de Caetés - PE - Digitador",
      "numeroQuestao": "QConcursos Q4459666",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4459666",
        "banca": "UPENET/IAUPE",
        "orgao": "Prefeitura de Caetés - PE",
        "ano": 2018,
        "provaConformePDF": "UPENET/IAUPE - 2018 - Prefeitura de Caetés - PE - Digitador",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "C",
        "resolucaoIndex": 2,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-22-003",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Colar Especial controla quais elementos são transferidos, como valores, fórmulas ou formatos. Não oferece a opção citada como mecanismo para definir duas casas decimais.",
      "A configuração de casas decimais pertence à categoria Moeda na janela Formatar Células. A suposta guia Dinheiro com opção de colagem mistura comandos distintos.",
      "Se B15 contém número, Formatar Células, categoria Moeda, permite selecionar duas casas decimais e exibir R$ 527,20 sem modificar o valor. Se estiver como texto, será preciso convertê-lo antes.",
      "Colar Especial não é a janela de definição do número de casas decimais de uma célula já preenchida. Esse ajuste é efetuado na formatação numérica.",
      "Não existe o comando padrão descrito de formatação como dado copiado da Internet. O conteúdo pode vir como texto ou número; depois de assegurar tipo numérico, ajusta-se Moeda com duas casas."
    ]
  },
  "Q-REAL-INF-QC-4456479-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4456479-L09",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-003",
      "topic": "Usar SOMA, revisar dados e relatório e conferir destinatários, assunto e anexos atende ao processamento e ao envio ",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um auxiliar administrativo de uma secretaria municipal precisa consolidar despesas registradas em uma planilha eletrônica, revisar um relatório textual e encaminhar o documento final à chefia por correio eletrônico. A planilha contém valores no intervalo B2:B20, e o relatório deve apresentar o total das despesas, manter a formatação padronizada e preservar a integridade das informações durante o compartilhamento. Considerando os recursos usuais de editores de texto, planilhas eletrônicas e correio eletrônico, assinale a alternativa correta.",
      "options": [
        "Substituir as fórmulas da planilha por valores digitados manualmente, inserir o total no relatório e encaminhar o arquivo, pois a ausência de fórmulas impede alterações acidentais no cálculo durante a consulta.",
        "Calcular o total por meio da função de contagem de células preenchidas, aplicar a formatação monetária ao resultado e enviar o relatório em formato editável, independentemente da necessidade de preservar sua apresentação.",
        "Inserir o total no corpo do correio eletrônico e dispensar o envio do relatório quando a chefia tiver acesso à pasta compartilhada, independentemente das regras internas de registro e tramitação documental.",
        "Utilizar a função de soma para totalizar o intervalo, revisar o conteúdo e a formatação do relatório e conferir destinatário, assunto e arquivo anexado antes do envio pelo correio eletrônico institucional.",
        "Utilizar a função de soma no intervalo B2:B20, revisar o relatório e encaminhar a mensagem com o documento anexado, considerando desnecessário conferir o destinatário e a versão do arquivo quando o envio ocorrer pelo sistema institucional."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a alternativa “Substituir as fórmulas da planilha por valores digitados manualmente, inserir o total no relatório e…” não atende ao conceito ou ao resultado exigido. Substituir fórmulas por digitação manual ou dispensar checagem dos anexos.",
        "Incorreta: a alternativa “Calcular o total por meio da função de contagem de células preenchidas, aplicar a formatação monetár…” não atende ao conceito ou ao resultado exigido. Substituir fórmulas por digitação manual ou dispensar checagem dos anexos.",
        "Incorreta: a alternativa “Inserir o total no corpo do correio eletrônico e dispensar o envio do relatório quando a chefia tive…” não atende ao conceito ou ao resultado exigido. Substituir fórmulas por digitação manual ou dispensar checagem dos anexos.",
        "Correta: Usar SOMA, revisar dados e relatório e conferir destinatários, assunto e anexos atende ao processamento e ao envio institucional seguros.",
        "Incorreta: a alternativa “Utilizar a função de soma no intervalo B2:B20, revisar o relatório e encaminhar a mensagem com o doc…” não atende ao conceito ou ao resultado exigido. Substituir fórmulas por digitação manual ou dispensar checagem dos anexos."
      ],
      "explanation": "Usar SOMA, revisar dados e relatório e conferir destinatários, assunto e anexos atende ao processamento e ao envio institucional seguros.",
      "concept": "Usar SOMA, revisar dados e relatório e conferir destinatários, assunto e anexos atende ao processamento e ao envio institucional seguros.",
      "trap": "Substituir fórmulas por digitação manual ou dispensar checagem dos anexos.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Usar SOMA, revisar dados e relatório e conferir destinatários, assunto e anexos atende ao processamento e ao envio institucional seguros.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "AMAUC",
      "orgao": "Consórcio Lambari",
      "ano": 2026,
      "prova": "AMAUC - 2026 - Consórcio Lambari - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4456479",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4456479",
        "banca": "AMAUC",
        "orgao": "Consórcio Lambari",
        "ano": 2026,
        "provaConformePDF": "AMAUC - 2026 - Consórcio Lambari - Auxiliar Administrativo",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "D",
        "resolucaoIndex": 3,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-14-003",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Substituir fórmulas por valores fixos elimina atualização automática e pode ocultar erros futuros. Preservar o cálculo exige fórmulas corretas e controle da versão, não digitação manual indiscriminada.",
      "Contar células preenchidas fornece o número de registros, não o total monetário de B2:B20. Aplicar moeda à contagem não transforma a quantidade de células em soma de despesas.",
      "O acesso a uma pasta compartilhada não dispensa necessariamente o encaminhamento formal do relatório. Devem ser respeitadas as regras institucionais de registro, autorização e tramitação.",
      "A fórmula SOMA(B2:B20) consolida despesas; revisão e formatação melhoram conteúdo e apresentação. Conferir destinatário, assunto e versão do anexo reduz erros antes do envio institucional.",
      "Embora soma e revisão sejam adequadas, usar correio institucional não impede selecionar a pessoa ou a versão errada. Conferir destinatário e arquivo continua necessário."
    ]
  },
  "Q-REAL-INF-QC-4456471-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4456471-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-001",
      "topic": "I é verdadeira: referências relativas e absolutas mudam de maneira diferente ao copiar fórmulas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma secretaria municipal utiliza planilhas eletrônicas para consolidar despesas e um sistema informatizado para registrar solicitações administrativas. Um auxiliar administrativo percebe que, ao copiar fórmulas de uma planilha para outras linhas, alguns resultados deixam de corresponder aos dados esperados. Ao mesmo tempo, a chefia recomenda que os documentos sejam compartilhados pelos canais institucionais autorizados, evitando o envio de informações funcionais a destinatários incorretos. Considere as asserções a seguir. I.Ao copiar fórmulas em uma planilha eletrônica, o servidor deve verificar se as referências às células foram ajustadas conforme o resultado pretendido, utilizando referências relativas ou absolutas de acordo com a necessidade. PORQUE II.Nas planilhas eletrônicas, todas as referências de células permanecem fixas quando uma fórmula é copiada para outra posição, independentemente do tipo de referência utilizado. Assinale a alternativa correta.",
      "options": [
        "A asserção I é falsa, e a II é verdadeira.",
        "As asserções I e II são verdadeiras, e a II justifica corretamente a I.",
        "A asserção I é verdadeira, e a II é falsa.",
        "As asserções I e II são falsas.",
        "As asserções I e II são verdadeiras, mas a II não justifica corretamente a I."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “A asserção I é falsa, e a II é verdadeira.” não atende ao conceito ou ao resultado exigido. Assumir que todas as referências ficam travadas durante a cópia.",
        "Incorreta: a alternativa “As asserções I e II são verdadeiras, e a II justifica corretamente a I.” não atende ao conceito ou ao resultado exigido. Assumir que todas as referências ficam travadas durante a cópia.",
        "Correta: I é verdadeira: referências relativas e absolutas mudam de maneira diferente ao copiar fórmulas; II é falsa porque elas não permanecem sempre fixas.",
        "Incorreta: a alternativa “As asserções I e II são falsas.” não atende ao conceito ou ao resultado exigido. Assumir que todas as referências ficam travadas durante a cópia.",
        "Incorreta: a alternativa “As asserções I e II são verdadeiras, mas a II não justifica corretamente a I.” não atende ao conceito ou ao resultado exigido. Assumir que todas as referências ficam travadas durante a cópia."
      ],
      "explanation": "I é verdadeira: referências relativas e absolutas mudam de maneira diferente ao copiar fórmulas; II é falsa porque elas não permanecem sempre fixas.",
      "concept": "I é verdadeira: referências relativas e absolutas mudam de maneira diferente ao copiar fórmulas; II é falsa porque elas não permanecem sempre fixas.",
      "trap": "Assumir que todas as referências ficam travadas durante a cópia.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: I é verdadeira: referências relativas e absolutas mudam de maneira diferente ao copiar fórmulas; II é falsa porque elas não permanecem sempre fixas.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "AMAUC",
      "orgao": "Consórcio Lambari",
      "ano": 2026,
      "prova": "AMAUC - 2026 - Consórcio Lambari - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4456471",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4456471",
        "banca": "AMAUC",
        "orgao": "Consórcio Lambari",
        "ano": 2026,
        "provaConformePDF": "AMAUC - 2026 - Consórcio Lambari - Auxiliar Administrativo",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com (1).pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "C",
        "resolucaoIndex": 2,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-23-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "I é verdadeira porque referências relativas deslocam-se ao copiar e referências absolutas permanecem fixas. II é falsa ao afirmar que todas permanecem invariáveis.",
      "I está correta, mas II não pode justificá-la: A1 pode tornar-se A2 na cópia para baixo, ao contrário de $A$1. As referências não são todas fixas.",
      "I é verdadeira: o tipo de referência deve acompanhar a intenção do cálculo. II é falsa: referências relativas mudam, absolutas fixam linha e coluna, e mistas fixam apenas uma dimensão.",
      "I não é falsa: verificar as referências após cópia evita erros de cálculo. II é falsa porque o comportamento depende dos cifrões presentes na referência.",
      "Não se trata de duas asserções verdadeiras sem vínculo causal. II é falsa, pois ignora o deslocamento de referências relativas e a natureza parcialmente fixa das mistas."
    ]
  }
};
