/** Fase 2E.2 INFO — origem 09, itens 13–24. */
export const EDITORIAL_02 = {
  "Q-REAL-INF-QC-4456455-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4456455-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "Na PROCX, se_não_encontrada define o texto alternativo",
      "type": "classica",
      "difficulty": "media",
      "stem": "O setor de gestão de pessoas de uma prefeitura mantém, no Microsoft Excel, a planilha Movimentações com o histórico de lotações dos servidores: a coluna A registra a matrícula e a coluna C, a unidade de lotação, sendo incluída uma nova linha a cada transferência, em ordem cronológica. Em outra planilha, a célula G2 deve exibir, por meio da função PROCX, a lotação atual da matrícula digitada em F2 e apresentar o texto \"Matrícula não localizada\" quando a matrícula não constar do histórico. Para atender a essas exigências, o texto \"Matrícula não localizada\" deve ser informado no argumento ___________ da função, e o valor -1 deve ser informado no argumento ___________, de modo que a pesquisa comece pelo último item do intervalo. Assinale a alternativa que preenche correta e respectivamente as lacunas.",
      "options": [
        "se_não_encontrada - modo_correspondência",
        "modo_correspondência - modo_pesquisa",
        "matriz_retorno - modo_correspondência",
        "se_não_encontrada - modo_pesquisa",
        "matriz_retorno - modo_pesquisa"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a alternativa “se_não_encontrada - modo_correspondência” não atende ao conceito ou ao resultado exigido. Trocar o modo de pesquisa pelo modo de correspondência.",
        "Incorreta: a alternativa “modo_correspondência - modo_pesquisa” não atende ao conceito ou ao resultado exigido. Trocar o modo de pesquisa pelo modo de correspondência.",
        "Incorreta: a alternativa “matriz_retorno - modo_correspondência” não atende ao conceito ou ao resultado exigido. Trocar o modo de pesquisa pelo modo de correspondência.",
        "Correta: Na PROCX, se_não_encontrada define o texto alternativo; modo_pesquisa recebe -1 para pesquisar do último ao primeiro registro.",
        "Incorreta: a alternativa “matriz_retorno - modo_pesquisa” não atende ao conceito ou ao resultado exigido. Trocar o modo de pesquisa pelo modo de correspondência."
      ],
      "explanation": "Na PROCX, se_não_encontrada define o texto alternativo; modo_pesquisa recebe -1 para pesquisar do último ao primeiro registro.",
      "concept": "Na PROCX, se_não_encontrada define o texto alternativo; modo_pesquisa recebe -1 para pesquisar do último ao primeiro registro.",
      "trap": "Trocar o modo de pesquisa pelo modo de correspondência.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Na PROCX, se_não_encontrada define o texto alternativo; modo_pesquisa recebe -1 para pesquisar do último ao primeiro registro.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "AMAUC",
      "orgao": "Consórcio Lambari",
      "ano": 2026,
      "prova": "AMAUC - 2026 - Consórcio Lambari - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4456455",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4456455",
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
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "se_não_encontrada recebe corretamente a mensagem para matrícula ausente. Porém -1 no modo_correspondência procura correspondência exata ou próximo menor, não determina a direção da pesquisa.",
      "modo_correspondência controla o tipo de correspondência, recebendo códigos numéricos, não a mensagem textual. O modo_pesquisa pode receber -1 para percorrer os registros em ordem inversa.",
      "matriz_retorno indica o intervalo que contém as lotações, como a coluna C. Não recebe a mensagem de ausência; modo_correspondência também não controla a direção da busca.",
      "O quarto argumento se_não_encontrada recebe a mensagem. O sexto, modo_pesquisa, recebe -1 para buscar do último ao primeiro. Exemplo: =PROCX(F2;Movimentações!A:A;Movimentações!C:C;\"Matrícula não localizada\";0;-1).",
      "modo_pesquisa=-1 está adequado, mas matriz_retorno precisa apontar para as lotações da coluna C. A mensagem de ausência pertence ao argumento se_não_encontrada."
    ]
  },
  "Q-REAL-INF-QC-4455082-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4455082-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "CONT.SE(B2:B6",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma planilha do Microsoft Excel, um servidor registrou, no intervalo B2:B6, os valores correspondentes às despesas de cinco setores administrativos. Para verificar quantos desses valores são superiores a R$ 2.000,00, pretende utilizar uma função que realize a contagem automaticamente. Na versão em português do Excel 2007 ou superior, a fórmula adequada para essa contagem é:",
      "options": [
        "=SOMA(B2:B6;\">2000\")",
        "=CONT.VALORES(B2:B6;\">2000\")",
        "=MÉDIASE(B2:B6;\">2000\")",
        "=CONT.SE(B2:B6;\">2000\")"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a alternativa “=SOMA(B2:B6;\">2000\")” não atende ao conceito ou ao resultado exigido. Confundir contagem condicional com soma, média ou contagem de células preenchidas.",
        "Incorreta: a alternativa “=CONT.VALORES(B2:B6;\">2000\")” não atende ao conceito ou ao resultado exigido. Confundir contagem condicional com soma, média ou contagem de células preenchidas.",
        "Incorreta: a alternativa “=MÉDIASE(B2:B6;\">2000\")” não atende ao conceito ou ao resultado exigido. Confundir contagem condicional com soma, média ou contagem de células preenchidas.",
        "Correta: CONT.SE(B2:B6;\">2000\") conta somente células com valor superior a 2000."
      ],
      "explanation": "CONT.SE(B2:B6;\">2000\") conta somente células com valor superior a 2000.",
      "concept": "CONT.SE(B2:B6;\">2000\") conta somente células com valor superior a 2000.",
      "trap": "Confundir contagem condicional com soma, média ou contagem de células preenchidas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: CONT.SE(B2:B6;\">2000\") conta somente células com valor superior a 2000.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "Instituto IDEAP",
      "orgao": "Prefeitura de Rio Piracicaba - MG",
      "ano": 2026,
      "prova": "Instituto IDEAP - 2026 - Prefeitura de Rio Piracicaba - MG - Assistente Legislativo",
      "numeroQuestao": "QConcursos Q4455082",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4455082",
        "banca": "Instituto IDEAP",
        "orgao": "Prefeitura de Rio Piracicaba - MG",
        "ano": 2026,
        "provaConformePDF": "Instituto IDEAP - 2026 - Prefeitura de Rio Piracicaba - MG - Assistente Legislativo",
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
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "SOMA adiciona números, não conta células que satisfazem um critério. A cadeia \">2000\" não transforma essa função em contagem condicional.",
      "CONT.VALORES contabiliza células não vazias e não interpreta o segundo argumento como critério. Inclusive textos preenchidos podem ser contados, independentemente do valor monetário.",
      "MÉDIASE calcula a média dos valores que atendem à condição, não sua quantidade. Por exemplo, para 2.500 e 3.500, devolveria 3.000 em vez de dois.",
      "CONT.SE avalia cada célula do intervalo B2:B6 e conta as que atendem a \">2000\". O operador maior que exclui exatamente R$ 2.000,00."
    ]
  },
  "Q-REAL-INF-QC-4455081-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4455081-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-001",
      "topic": "=B2*(1+$C$2) deixa B2 relativa e mantém C2 absoluta para copiar o percentual fixo.",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um servidor utiliza o Microsoft Excel 2007 BR ou superior para acompanhar despesas administrativas. Na célula B2, foi registrado o valor de R$ 1.200,00 e, na célula C2, o percentual de reajuste de 5%. Para calcular o valor atualizado na célula D2, foi inserida a fórmula =B2*(1+C2). Posteriormente, o servidor pretende copiar a fórmula de D2 para as linhas seguintes da coluna D, mantendo fixa a referência à célula C2, enquanto os valores da coluna B deverão variar conforme cada linha. Para atender a essa finalidade, a fórmula a ser inserida em D2, antes da cópia, é:",
      "options": [
        "=$B$2*(1+C2)",
        "=B2*(1+$C$2)",
        "=B$2*(1+$C2)",
        "=$B2*(1+C3)"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “=$B$2*(1+C2)” não atende ao conceito ou ao resultado exigido. Fixar valor-base em vez do percentual aplicado a todas as linhas.",
        "Correta: =B2*(1+$C$2) deixa B2 relativa e mantém C2 absoluta para copiar o percentual fixo.",
        "Incorreta: a alternativa “=B$2*(1+$C2)” não atende ao conceito ou ao resultado exigido. Fixar valor-base em vez do percentual aplicado a todas as linhas.",
        "Incorreta: a alternativa “=$B2*(1+C3)” não atende ao conceito ou ao resultado exigido. Fixar valor-base em vez do percentual aplicado a todas as linhas."
      ],
      "explanation": "=B2*(1+$C$2) deixa B2 relativa e mantém C2 absoluta para copiar o percentual fixo.",
      "concept": "=B2*(1+$C$2) deixa B2 relativa e mantém C2 absoluta para copiar o percentual fixo.",
      "trap": "Fixar valor-base em vez do percentual aplicado a todas as linhas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: =B2*(1+$C$2) deixa B2 relativa e mantém C2 absoluta para copiar o percentual fixo.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "Instituto IDEAP",
      "orgao": "Prefeitura de Rio Piracicaba - MG",
      "ano": 2026,
      "prova": "Instituto IDEAP - 2026 - Prefeitura de Rio Piracicaba - MG - Assistente Legislativo",
      "numeroQuestao": "QConcursos Q4455081",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4455081",
        "banca": "Instituto IDEAP",
        "orgao": "Prefeitura de Rio Piracicaba - MG",
        "ano": 2026,
        "provaConformePDF": "Instituto IDEAP - 2026 - Prefeitura de Rio Piracicaba - MG - Assistente Legislativo",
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
        "classificacaoCurricular": "INF-23-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "$B$2 fixa a despesa da linha 2, enquanto C2 muda ao copiar. O comando exige justamente o inverso: despesas por linha e percentual único.",
      "B2 é relativa e $C$2 fixa a coluna C e a linha 2. Com 1.200 e 5%, D2=1.260; em D3 a fórmula será =B3*(1+$C$2).",
      "B$2 fixa a linha da despesa, impedindo acompanhar B3, B4 e assim por diante. $C2 fixa somente a coluna, permitindo que o reajuste mude de linha.",
      "$B2 permite variar a linha da despesa, mas C3 já referencia a célula incorreta e continuará se deslocando. É necessário apontar para $C$2."
    ]
  },
  "Q-REAL-INF-QC-4453951-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4453951-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-001",
      "topic": "De D2 para F4 são duas colunas e duas linhas: $B2→$B4, C$1→E$1, $C2→$C4.",
      "type": "classica",
      "difficulty": "media",
      "stem": "Assinale a alternativa que apresenta a fórmula obtida no Microsoft Excel em português, configurado com o estilo de referência A1, quando a célula D2, que contém =SE($B2=\"Pago\";C$1*$C2;0), é copiada e colada na célula F4.",
      "options": [
        "=SE($D4=\"Pago\";E$1*$E4;0).",
        "=SE($B4=\"Pago\";E$1*$C4;0).",
        "=SE($B2=\"Pago\";E$1*$C2;0).",
        "=SE($B4=\"Pago\";C$1*$C4;0)."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “=SE($D4=\"Pago\";E$1*$E4;0).” não atende ao conceito ou ao resultado exigido. Não respeitar cada componente relativo ou absoluto das referências mistas.",
        "Correta: De D2 para F4 são duas colunas e duas linhas: $B2→$B4, C$1→E$1, $C2→$C4.",
        "Incorreta: a alternativa “=SE($B2=\"Pago\";E$1*$C2;0).” não atende ao conceito ou ao resultado exigido. Não respeitar cada componente relativo ou absoluto das referências mistas.",
        "Incorreta: a alternativa “=SE($B4=\"Pago\";C$1*$C4;0).” não atende ao conceito ou ao resultado exigido. Não respeitar cada componente relativo ou absoluto das referências mistas."
      ],
      "explanation": "De D2 para F4 são duas colunas e duas linhas: $B2→$B4, C$1→E$1, $C2→$C4.",
      "concept": "De D2 para F4 são duas colunas e duas linhas: $B2→$B4, C$1→E$1, $C2→$C4.",
      "trap": "Não respeitar cada componente relativo ou absoluto das referências mistas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: De D2 para F4 são duas colunas e duas linhas: $B2→$B4, C$1→E$1, $C2→$C4.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IDESG",
      "orgao": "Prefeitura de Água Doce do Norte - ES",
      "ano": 2026,
      "prova": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Assistente Administrativo",
      "numeroQuestao": "QConcursos Q4453951",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4453951",
        "banca": "IDESG",
        "orgao": "Prefeitura de Água Doce do Norte - ES",
        "ano": 2026,
        "provaConformePDF": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Assistente Administrativo",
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
        "classificacaoCurricular": "INF-23-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Os cifrões antes de B e C congelam suas colunas, de modo que não podem mudar para D e E. Apenas a coluna de C$1 avança duas posições.",
      "A cópia D2→F4 desloca duas colunas e duas linhas. $B2 torna-se $B4; C$1 torna-se E$1; $C2 torna-se $C4. O texto e os números constantes não mudam.",
      "As linhas em $B2 e $C2 não possuem cifrão, por isso devem avançar de 2 para 4. C$1 torna-se E$1 corretamente, mas as demais referências estão incorretas.",
      "$B4 e $C4 respeitam o deslocamento vertical, porém C$1 fixa apenas a linha 1. A coluna C deve avançar duas posições e tornar-se E$1."
    ]
  },
  "Q-REAL-INF-QC-4453943-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4453943-L09",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-004",
      "topic": "I, III e V são verdadeiras",
      "type": "classica",
      "difficulty": "media",
      "stem": "Sobre os recursos de tabelas e funções do Microsoft Excel e a navegação InPrivate no Microsoft Edge, analise as afirmativas a seguir: I. Nas tabelas do Excel, as referências estruturadas usam nomes da tabela e das colunas e se ajustam quando linhas de dados são acrescentadas ou removidas. II. A conversão de uma tabela em intervalo comum preserva a expansão automática e mantém inalteradas nas fórmulas existentes as referências estruturadas usadas originalmente pelo Excel. III. A função CONT.SES contabiliza as ocorrências em que todos os critérios informados são atendidos nas posições correspondentes dos intervalos avaliados pela fórmula utilizada no Excel. IV. Na função SUBTOTAL, o argumento 9 inclui no cálculo as linhas ocultadas por filtro, enquanto o argumento 109 exclui essas linhas do resultado apresentado final. V. A navegação InPrivate reduz os rastros locais após o encerramento, mas não impede que a organização ou o provedor tenham acesso a dados da atividade. Estão corretas as afirmativas:",
      "options": [
        "I, II e IV, apenas.",
        "II, III e V, apenas.",
        "I, III e V, apenas.",
        "I, IV e V, apenas."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a alternativa “I, II e IV, apenas.” não atende ao conceito ou ao resultado exigido. Confundir a diferença dos códigos 9 e 109 de SUBTOTAL para linhas ocultas manualmente com linhas filtradas.",
        "Incorreta: a alternativa “II, III e V, apenas.” não atende ao conceito ou ao resultado exigido. Confundir a diferença dos códigos 9 e 109 de SUBTOTAL para linhas ocultas manualmente com linhas filtradas.",
        "Correta: I, III e V são verdadeiras; II é falsa porque converter tabela em intervalo perde comportamentos de tabela; IV é falsa porque tanto 9 como 109 excluem linhas filtradas.",
        "Incorreta: a alternativa “I, IV e V, apenas.” não atende ao conceito ou ao resultado exigido. Confundir a diferença dos códigos 9 e 109 de SUBTOTAL para linhas ocultas manualmente com linhas filtradas."
      ],
      "explanation": "I, III e V são verdadeiras; II é falsa porque converter tabela em intervalo perde comportamentos de tabela; IV é falsa porque tanto 9 como 109 excluem linhas filtradas.",
      "concept": "I, III e V são verdadeiras; II é falsa porque converter tabela em intervalo perde comportamentos de tabela; IV é falsa porque tanto 9 como 109 excluem linhas filtradas.",
      "trap": "Confundir a diferença dos códigos 9 e 109 de SUBTOTAL para linhas ocultas manualmente com linhas filtradas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: I, III e V são verdadeiras; II é falsa porque converter tabela em intervalo perde comportamentos de tabela; IV é falsa porque tanto 9 como 109 excluem linhas filtradas.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IDESG",
      "orgao": "Prefeitura de Água Doce do Norte - ES",
      "ano": 2026,
      "prova": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Auxiliar Administrativo",
      "numeroQuestao": "QConcursos Q4453943",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4453943",
        "banca": "IDESG",
        "orgao": "Prefeitura de Água Doce do Norte - ES",
        "ano": 2026,
        "provaConformePDF": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Auxiliar Administrativo",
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
        "classificacaoCurricular": "INF-22-004",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "I é verdadeira pelas referências estruturadas. II é falsa: converter tabela em intervalo elimina características da tabela e converte referências estruturadas em referências comuns. IV também é falsa, pois ambos os códigos excluem linhas filtradas.",
      "III é verdadeira porque CONT.SES exige todos os critérios na mesma posição; V é verdadeira porque InPrivate não torna a atividade invisível à rede. II é falsa após conversão em intervalo comum.",
      "I, III e V estão corretas: referências estruturadas acompanham a tabela; CONT.SES combina critérios; InPrivate limita rastros locais. II perde recursos de tabela; IV confunde linhas filtradas com linhas ocultadas manualmente.",
      "I e V são verdadeiras, mas IV está incorreta. SUBTOTAL com 9 soma incluindo linhas ocultas manualmente e 109 as exclui; os dois ignoram linhas removidas pelo filtro. III também é verdadeira."
    ]
  },
  "Q-REAL-INF-QC-4452620-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4452620-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "I e II são verdadeiras",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma planilha do Excel 2019, foram registrados valores numéricos no intervalo B2:B6. Considerando o funcionamento das funções básicas em sua configuração padrão, analise: I. =MÉDIA(B2:B6) retorna a média aritmética dos valores numéricos existentes no intervalo. II. =MÁXIMO(B2:B6) retorna o maior valor numérico encontrado no intervalo indicado. III. =SOMA(B2;B6) produz necessariamente o mesmo resultado de =SOMA(B2:B6). Está(ão) correta(s):",
      "options": [
        "Apenas I e III.",
        "Apenas II e III.",
        "Apenas I.",
        "Apenas I e II."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a alternativa “Apenas I e III.” não atende ao conceito ou ao resultado exigido. Confundir separador de argumentos com operador de intervalo.",
        "Incorreta: a alternativa “Apenas II e III.” não atende ao conceito ou ao resultado exigido. Confundir separador de argumentos com operador de intervalo.",
        "Incorreta: a alternativa “Apenas I.” não atende ao conceito ou ao resultado exigido. Confundir separador de argumentos com operador de intervalo.",
        "Correta: I e II são verdadeiras; III é falsa porque ponto e vírgula seleciona duas células, enquanto dois pontos denota intervalo contínuo."
      ],
      "explanation": "I e II são verdadeiras; III é falsa porque ponto e vírgula seleciona duas células, enquanto dois pontos denota intervalo contínuo.",
      "concept": "I e II são verdadeiras; III é falsa porque ponto e vírgula seleciona duas células, enquanto dois pontos denota intervalo contínuo.",
      "trap": "Confundir separador de argumentos com operador de intervalo.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: I e II são verdadeiras; III é falsa porque ponto e vírgula seleciona duas células, enquanto dois pontos denota intervalo contínuo.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IDESG",
      "orgao": "Prefeitura de Água Doce do Norte - ES",
      "ano": 2026,
      "prova": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Agente Fiscal",
      "numeroQuestao": "QConcursos Q4452620",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4452620",
        "banca": "IDESG",
        "orgao": "Prefeitura de Água Doce do Norte - ES",
        "ano": 2026,
        "provaConformePDF": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Agente Fiscal",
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
        "classificacaoCurricular": "INF-23-002",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "I está correta porque MÉDIA divide a soma pela quantidade de valores numéricos. III é falsa: B2;B6 indica apenas duas células, enquanto B2:B6 inclui cinco posições.",
      "II está correta porque MÁXIMO encontra o maior número do intervalo. III não é necessariamente verdadeira: B3, B4 e B5 podem conter números que alterem a soma.",
      "I é verdadeira, mas II também: MÁXIMO(B2:B6) percorre todo o intervalo e devolve seu maior número. A seleção exclusiva de I é incompleta.",
      "MÉDIA calcula a média aritmética e MÁXIMO retorna o maior valor. III é falsa: por exemplo, para 1,2,3,4,5, SOMA(B2;B6)=6, enquanto SOMA(B2:B6)=15."
    ]
  },
  "Q-REAL-INF-QC-4452618-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4452618-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-002",
      "topic": "MÉDIA(8",
      "type": "classica",
      "difficulty": "media",
      "stem": "No Microsoft Excel 2019, em determinada planilha, as células apresentam os seguintes valores: A1 = 8 A2 = 12 A3 = 16 A4 = 4 Na célula B1 foi digitada a fórmula: =MÉDIA(A1:A3)+MÍNIMO(A1:A4)*2 Considerando a ordem de execução das operações e o funcionamento das funções utilizadas, o valor resultante em B1 será:",
      "options": [
        "16.",
        "20.",
        "24.",
        "32."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “16.” não atende ao conceito ou ao resultado exigido. Esquecer a precedência da multiplicação e a média das três primeiras células.",
        "Correta: MÉDIA(8;12;16)=12; MÍNIMO(8;12;16;4)=4; 12+4*2=20.",
        "Incorreta: a alternativa “24.” não atende ao conceito ou ao resultado exigido. Esquecer a precedência da multiplicação e a média das três primeiras células.",
        "Incorreta: a alternativa “32.” não atende ao conceito ou ao resultado exigido. Esquecer a precedência da multiplicação e a média das três primeiras células."
      ],
      "explanation": "MÉDIA(8;12;16)=12; MÍNIMO(8;12;16;4)=4; 12+4*2=20.",
      "concept": "MÉDIA(8;12;16)=12; MÍNIMO(8;12;16;4)=4; 12+4*2=20.",
      "trap": "Esquecer a precedência da multiplicação e a média das três primeiras células.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: MÉDIA(8;12;16)=12; MÍNIMO(8;12;16;4)=4; 12+4*2=20.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "IDESG",
      "orgao": "Prefeitura de Água Doce do Norte - ES",
      "ano": 2026,
      "prova": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Agente Fiscal",
      "numeroQuestao": "QConcursos Q4452618",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4452618",
        "banca": "IDESG",
        "orgao": "Prefeitura de Água Doce do Norte - ES",
        "ano": 2026,
        "provaConformePDF": "IDESG - 2026 - Prefeitura de Água Doce do Norte - ES - Agente Fiscal",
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
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "16 resultaria de somar a média 12 ao mínimo 4 sem aplicar o multiplicador 2. O termo MÍNIMO(A1:A4)*2 precisa ser calculado integralmente.",
      "MÉDIA(A1:A3)=(8+12+16)/3=12; MÍNIMO(A1:A4)=4. Multiplicação precede adição, logo 12+4×2=20.",
      "24 não é a soma dos termos corretos. O intervalo da média tem três células, resultando em 12, e o mínimo multiplicado por dois vale 8.",
      "32 surgiria se fosse calculado (12+4)×2, mas a fórmula não contém parênteses envolvendo a adição. O multiplicador afeta somente o mínimo."
    ]
  },
  "Q-REAL-INF-QC-4450504-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4450504-L09",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-004",
      "topic": "Tabela Dinâmica agrega milhares de registros por região e categoria preservando a base de dados original.",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe de vendas precisa consolidar milhares de registros agrupando os resultados por região e categoria de produto, sem alterar a base original. Qual recurso do Excel é especialmente adequado para essa finalidade?",
      "options": [
        "Congelar Painéis.",
        "Validação de Dados.",
        "Formatação Condicional.",
        "Mala Direta.",
        "Tabela Dinâmica."
      ],
      "answer": 4,
      "optionComments": [
        "Incorreta: a alternativa “Congelar Painéis.” não atende ao conceito ou ao resultado exigido. Confundir visualização/validação com agrupamento e totalização de registros.",
        "Incorreta: a alternativa “Validação de Dados.” não atende ao conceito ou ao resultado exigido. Confundir visualização/validação com agrupamento e totalização de registros.",
        "Incorreta: a alternativa “Formatação Condicional.” não atende ao conceito ou ao resultado exigido. Confundir visualização/validação com agrupamento e totalização de registros.",
        "Incorreta: a alternativa “Mala Direta.” não atende ao conceito ou ao resultado exigido. Confundir visualização/validação com agrupamento e totalização de registros.",
        "Correta: Tabela Dinâmica agrega milhares de registros por região e categoria preservando a base de dados original."
      ],
      "explanation": "Tabela Dinâmica agrega milhares de registros por região e categoria preservando a base de dados original.",
      "concept": "Tabela Dinâmica agrega milhares de registros por região e categoria preservando a base de dados original.",
      "trap": "Confundir visualização/validação com agrupamento e totalização de registros.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Tabela Dinâmica agrega milhares de registros por região e categoria preservando a base de dados original.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "FAU",
      "orgao": "Câmara de Nova Prata do Iguaçu - PR",
      "ano": 2026,
      "prova": "FAU - 2026 - Câmara de Nova Prata do Iguaçu - PR - Técnico em Informática",
      "numeroQuestao": "QConcursos Q4450504",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4450504",
        "banca": "FAU",
        "orgao": "Câmara de Nova Prata do Iguaçu - PR",
        "ano": 2026,
        "provaConformePDF": "FAU - 2026 - Câmara de Nova Prata do Iguaçu - PR - Técnico em Informática",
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
        "classificacaoCurricular": "INF-23-004",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Congelar Painéis mantém linhas ou colunas visíveis durante a rolagem, por exemplo cabeçalhos. Não agrupa registros nem calcula totais por região e categoria.",
      "Validação de Dados restringe entradas permitidas, como listas de categorias e limites numéricos. Não consolida os registros existentes em resumos multidimensionais.",
      "Formatação Condicional destaca células segundo critérios, como vendas acima da meta. Pode tornar padrões visíveis, mas não agrega milhares de linhas por campos.",
      "Mala Direta combina uma fonte de dados com um documento-modelo para gerar comunicações personalizadas. Não é recurso de consolidação estatística de vendas no Excel.",
      "Tabela Dinâmica permite arrastar região e categoria para linhas ou colunas e vendas para valores, aplicando soma ou outra agregação sem reescrever os registros da base."
    ]
  },
  "Q-REAL-INF-QC-4433372-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4433372-L09",
      "moduleId": "INF-26",
      "subtopicId": "INF-26-004",
      "topic": "IA generativa pode criar alucinações: informações falsas apresentadas com aparência de segurança",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Ferramentas generativas de texto, como o Gemini e o Copilot, estão sendo integradas ao fluxo de trabalho para auxiliar na redação de memorandos. No entanto, o uso dessas ferramentas exige que o servidor aplique o conceito de \"Human-in-the-loop\" (humano no comando). Assinale a alternativa que descreve CORRETAMENTE o risco técnico associado a essas IAs no contexto da redação oficial.",
      "options": [
        "As IAs garantem 100% de precisão jurídica, tornando desnecessária a consulta a manuais de redação oficial.",
        "A IA não possui conhecimento sobre a gramática da língua portuguesa, sendo incapaz de redigir frases coerentes.",
        "As IAs são sistemas de armazenamento de documentos, portanto, ao enviar um texto, ele é automaticamente arquivado na base de dados pública do município.",
        "O uso de IAs impede que o servidor faça edições posteriores, travando o arquivo para modificações após a geração inicial.",
        "As IAs generativas podem produzir \"alucinações\", que consistem em informações factuais falsas, porém apresentadas de forma convincente, exigindo verificação minuciosa do servidor."
      ],
      "answer": 4,
      "optionComments": [
        "Incorreta: a alternativa “As IAs garantem 100% de precisão jurídica, tornando desnecessária a consulta a manuais de redação of…” não atende ao conceito ou ao resultado exigido. Tratar geração textual como fonte juridicamente infalível.",
        "Incorreta: a alternativa “A IA não possui conhecimento sobre a gramática da língua portuguesa, sendo incapaz de redigir frases…” não atende ao conceito ou ao resultado exigido. Tratar geração textual como fonte juridicamente infalível.",
        "Incorreta: a alternativa “As IAs são sistemas de armazenamento de documentos, portanto, ao enviar um texto, ele é automaticame…” não atende ao conceito ou ao resultado exigido. Tratar geração textual como fonte juridicamente infalível.",
        "Incorreta: a alternativa “O uso de IAs impede que o servidor faça edições posteriores, travando o arquivo para modificações ap…” não atende ao conceito ou ao resultado exigido. Tratar geração textual como fonte juridicamente infalível.",
        "Correta: IA generativa pode criar alucinações: informações falsas apresentadas com aparência de segurança; exige revisão humana."
      ],
      "explanation": "IA generativa pode criar alucinações: informações falsas apresentadas com aparência de segurança; exige revisão humana.",
      "concept": "IA generativa pode criar alucinações: informações falsas apresentadas com aparência de segurança; exige revisão humana.",
      "trap": "Tratar geração textual como fonte juridicamente infalível.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: IA generativa pode criar alucinações: informações falsas apresentadas com aparência de segurança; exige revisão humana.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "FAFIPA",
      "orgao": "Prefeitura de Campina Grande do Sul - PR",
      "ano": 2026,
      "prova": "FAFIPA - 2026 - Prefeitura de Campina Grande do Sul - PR - Assistente Administrativo",
      "numeroQuestao": "QConcursos Q4433372",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4433372",
        "banca": "FAFIPA",
        "orgao": "Prefeitura de Campina Grande do Sul - PR",
        "ano": 2026,
        "provaConformePDF": "FAFIPA - 2026 - Prefeitura de Campina Grande do Sul - PR - Assistente Administrativo",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com.pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "E",
        "resolucaoIndex": 4,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-26-004",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Modelos generativos podem produzir citações legais inventadas ou desatualizadas. A responsabilidade pela correção do memorando permanece humana, incluindo consulta às normas e manuais de redação oficial.",
      "Modelos de linguagem podem produzir textos gramaticalmente coerentes em português. A fluência, entretanto, não assegura validade factual, adequação jurídica ou conformidade com padrões institucionais.",
      "Assistentes generativos processam instruções e dados; isso não implica arquivamento automático em banco público municipal. Retenção e compartilhamento dependem da ferramenta, contrato e configurações; dados protegidos exigem cautela.",
      "O texto gerado pode ser revisado, reescrito e transferido para editores conforme a ferramenta. O conceito de humano no comando exige precisamente que haja avaliação e possibilidade de correção.",
      "Alucinação é uma resposta aparentemente plausível que contém informações falsas ou não fundamentadas, como uma norma inexistente. O servidor deve confrontar afirmações com fontes confiáveis e validar a minuta antes do uso."
    ]
  },
  "Q-REAL-INF-QC-4432682-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4432682-L09",
      "moduleId": "INF-26",
      "subtopicId": "INF-26-003",
      "topic": "IA pode resumir manifestações e preparar minuta, mas servidor deve conferir fatos, sentido e alinhamento institucio",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um servidor responsável pela Ouvidoria da Secretaria de Saúde recebeu centenas de manifestações em texto aberto enviadas pela população com críticas, elogios e sugestões sobre serviço de saúde do estado. Com o objetivo de agilizar o trabalho de análise e produzir um relatório executivo sintético para a diretoria, o servidor decidiu utilizar uma ferramenta de Inteligência Artificial (IA) Generativa. Considerando a aplicação prática e o comportamento esperado dessa tecnologia no ambiente de trabalho, assinale a afirmativa correta.",
      "options": [
        "A ferramenta pode ser aplicada para analisar textos, resumir as principais demandas e gerar uma minuta do relatório, exigindo que o servidor revise o conteúdo para garantir sua exatidão e o alinhamento institucional.",
        "A ferramenta realiza a impressão e o envio físico dos relatórios pelos correios de forma automatizada, dispensando o uso de conexões de rede ou comandos de instrução (prompts).",
        "A ferramenta atua bloqueando o recebimento de novas mensagens de cidadãos no portal de atendimento e formatando o disco rígido do computador para otimizar o processamento.",
        "A ferramenta assegura total precisão factual sem risco de falhas ou \"alucinações\" nos dados, tornando desnecessária qualquer verificação ou validação humana sobre o relatório gerado."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: IA pode resumir manifestações e preparar minuta, mas servidor deve conferir fatos, sentido e alinhamento institucional.",
        "Incorreta: a alternativa “A ferramenta realiza a impressão e o envio físico dos relatórios pelos correios de forma automatizad…” não atende ao conceito ou ao resultado exigido. Atribuir à IA precisão absoluta ou ações físicas que não foram automatizadas.",
        "Incorreta: a alternativa “A ferramenta atua bloqueando o recebimento de novas mensagens de cidadãos no portal de atendimento e…” não atende ao conceito ou ao resultado exigido. Atribuir à IA precisão absoluta ou ações físicas que não foram automatizadas.",
        "Incorreta: a alternativa “A ferramenta assegura total precisão factual sem risco de falhas ou \"alucinações\" nos dados, tornand…” não atende ao conceito ou ao resultado exigido. Atribuir à IA precisão absoluta ou ações físicas que não foram automatizadas."
      ],
      "explanation": "IA pode resumir manifestações e preparar minuta, mas servidor deve conferir fatos, sentido e alinhamento institucional.",
      "concept": "IA pode resumir manifestações e preparar minuta, mas servidor deve conferir fatos, sentido e alinhamento institucional.",
      "trap": "Atribuir à IA precisão absoluta ou ações físicas que não foram automatizadas.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: IA pode resumir manifestações e preparar minuta, mas servidor deve conferir fatos, sentido e alinhamento institucional.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "FGV",
      "orgao": "SES-TO",
      "ano": 2026,
      "prova": "FGV - 2026 - SES-TO - Assistente de Serviços de Saúde",
      "numeroQuestao": "QConcursos Q4432682",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4432682",
        "banca": "FGV",
        "orgao": "SES-TO",
        "ano": 2026,
        "provaConformePDF": "FGV - 2026 - SES-TO - Assistente de Serviços de Saúde",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com.pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "A",
        "resolucaoIndex": 0,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-26-003",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "IA generativa pode agrupar temas, resumir manifestações e redigir uma minuta. O servidor deve conferir se a síntese preserva o sentido dos relatos, evitar omissões e usar ferramenta autorizada com proteção dos dados pessoais.",
      "Impressão e postagem física dependem de dispositivos, serviços e integrações específicas. Um modelo generativo de texto não executa automaticamente essas operações simplesmente por receber manifestações da ouvidoria.",
      "Bloquear mensagens e formatar disco são ações de controle de sistemas, não tarefas de síntese textual. Além de não atender ao objetivo, poderiam comprometer disponibilidade e integridade dos registros.",
      "A IA pode inventar fatos, distorcer proporções ou omitir manifestações relevantes. Sua capacidade de produzir um texto convincente não elimina a necessidade de verificação humana e validação institucional."
    ]
  },
  "Q-REAL-INF-QC-4423866-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4423866-L09",
      "moduleId": "INF-26",
      "subtopicId": "INF-26-005",
      "topic": "A opção incorreta recomenda dados pessoais identificáveis",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "O Ministério da Gestão e da Inovação em Serviços Públicos publicou, em 2025, um guia prático para o uso responsável da Inteligência Artificial Generativa (IA Generativa) no dia a dia do serviço público a fim de promover o uso consciente e evitar riscos relacionados à ética e à segurança. Segundo o referido guia, são boas práticas de uso da IA Generativa, EXCETO:",
      "options": [
        "Nunca implementar códigos ou divulgar links gerados por IA sem revisão técnica especializada.",
        "Nunca utilizar exemplos fictícios ou informações anonimizadas, dando preferência para o uso de dados pessoais ou identificáveis.",
        "Nunca utilizar a IA para tratar sobre informações estratégicas, sigilosas ou protegidas por lei.",
        "Sempre que possível, utilizar ferramentas de IA disponibilizadas ou homologadas pelo órgão público.",
        "Sempre que possível, manter registro do uso de IA (finalidade, versão e revisão), especialmente em atividades institucionais."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a alternativa “Nunca implementar códigos ou divulgar links gerados por IA sem revisão técnica especializada.” não atende ao conceito ou ao resultado exigido. Confundir qualidade de resposta com necessidade de enviar informações pessoais à ferramenta.",
        "Correta: A opção incorreta recomenda dados pessoais identificáveis; boa prática é minimizar dados, anonimizar quando possível e respeitar sigilo.",
        "Incorreta: a alternativa “Nunca utilizar a IA para tratar sobre informações estratégicas, sigilosas ou protegidas por lei.” não atende ao conceito ou ao resultado exigido. Confundir qualidade de resposta com necessidade de enviar informações pessoais à ferramenta.",
        "Incorreta: a alternativa “Sempre que possível, utilizar ferramentas de IA disponibilizadas ou homologadas pelo órgão público.” não atende ao conceito ou ao resultado exigido. Confundir qualidade de resposta com necessidade de enviar informações pessoais à ferramenta.",
        "Incorreta: a alternativa “Sempre que possível, manter registro do uso de IA (finalidade, versão e revisão), especialmente em a…” não atende ao conceito ou ao resultado exigido. Confundir qualidade de resposta com necessidade de enviar informações pessoais à ferramenta."
      ],
      "explanation": "A opção incorreta recomenda dados pessoais identificáveis; boa prática é minimizar dados, anonimizar quando possível e respeitar sigilo.",
      "concept": "A opção incorreta recomenda dados pessoais identificáveis; boa prática é minimizar dados, anonimizar quando possível e respeitar sigilo.",
      "trap": "Confundir qualidade de resposta com necessidade de enviar informações pessoais à ferramenta.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: A opção incorreta recomenda dados pessoais identificáveis; boa prática é minimizar dados, anonimizar quando possível e respeitar sigilo.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "FUNDATEC",
      "orgao": "Prefeitura de Porto Alegre - RS",
      "ano": 2026,
      "prova": "FUNDATEC - 2026 - Prefeitura de Porto Alegre - RS - Assistente Administrativo - DEMHAB",
      "numeroQuestao": "QConcursos Q4423866",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4423866",
        "banca": "FUNDATEC",
        "orgao": "Prefeitura de Porto Alegre - RS",
        "ano": 2026,
        "provaConformePDF": "FUNDATEC - 2026 - Prefeitura de Porto Alegre - RS - Assistente Administrativo - DEMHAB",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com.pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "B",
        "resolucaoIndex": 1,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-26-005",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "Revisar código e links gerados é boa prática: um código pode conter falhas de segurança e um endereço pode ser inexistente ou incorreto. Portanto, essa orientação não é a exceção.",
      "A orientação inverte a proteção de dados: deve-se preferir exemplos fictícios, dados públicos pertinentes ou dados adequadamente anonimizados, em vez de expor identificadores pessoais sem necessidade. É a exceção pedida.",
      "Informações estratégicas, sigilosas e legalmente protegidas não devem ser inseridas indiscriminadamente em assistentes generativos. A orientação protege confidencialidade e deve observar as regras institucionais de tratamento.",
      "Ferramentas autorizadas ou homologadas pelo órgão permitem avaliação de segurança, condições de tratamento e governança. Preferi-las reduz riscos de uso de serviços não aprovados.",
      "Registrar finalidade, ferramenta ou versão e revisão humana favorece rastreabilidade e prestação de contas. O registro deve respeitar regras de segurança e não reproduzir informações protegidas indevidamente."
    ]
  },
  "Q-REAL-INF-QC-4423862-L09": {
    "expected": {
      "id": "Q-REAL-INF-QC-4423862-L09",
      "moduleId": "INF-26",
      "subtopicId": "INF-26-001",
      "topic": "Sequência: Prompt=5, Viés=3, Alucinação=2, Algoritmo=1, Dataset=4.",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Com base em Maraun e Kiss (2025), relacione a Coluna 1 à Coluna 2, associando os termos relacionados à Inteligência Artificial (IA) aos seus respectivos conceitos. Coluna 1 1. Algoritmo. 2. Alucinação. 3. Bias (Viés). 4. Dataset. 5. Prompt. Coluna 2 ( ) Comando ou instrução dada a uma IA para que ela responda ou faça algo. ( ) Tendência de um modelo de IA de apresentar resultados distorcidos devido a dados tendenciosos usados no treinamento. ( ) Fenômeno no qual a IA gera respostas aparentemente precisas e confiantes, mas factualmente incorretas ou inventadas, sem respaldo nos dados de treinamento originais. ( ) Conjunto de regras ou instruções que um computador segue para resolver problemas, apresentar respostas, escrever textos, realizar cálculos e apresentar assuntos. ( ) Conjunto de dados usado para treinar e testar modelos de IA. A ordem correta de preenchimento dos parênteses, de cima para baixo, é:",
      "options": [
        "1 – 3 – 5 – 2 – 4.",
        "2 – 4 – 1 – 3 – 5.",
        "3 – 5 – 2 – 4 – 1.",
        "4 – 1 – 3 – 5 – 2.",
        "5 – 3 – 2 – 1 – 4."
      ],
      "answer": 4,
      "optionComments": [
        "Incorreta: a alternativa “1 – 3 – 5 – 2 – 4.” não atende ao conceito ou ao resultado exigido. Trocar instrução do usuário por conjunto de dados ou viés por informação inventada.",
        "Incorreta: a alternativa “2 – 4 – 1 – 3 – 5.” não atende ao conceito ou ao resultado exigido. Trocar instrução do usuário por conjunto de dados ou viés por informação inventada.",
        "Incorreta: a alternativa “3 – 5 – 2 – 4 – 1.” não atende ao conceito ou ao resultado exigido. Trocar instrução do usuário por conjunto de dados ou viés por informação inventada.",
        "Incorreta: a alternativa “4 – 1 – 3 – 5 – 2.” não atende ao conceito ou ao resultado exigido. Trocar instrução do usuário por conjunto de dados ou viés por informação inventada.",
        "Correta: Sequência: Prompt=5, Viés=3, Alucinação=2, Algoritmo=1, Dataset=4."
      ],
      "explanation": "Sequência: Prompt=5, Viés=3, Alucinação=2, Algoritmo=1, Dataset=4.",
      "concept": "Sequência: Prompt=5, Viés=3, Alucinação=2, Algoritmo=1, Dataset=4.",
      "trap": "Trocar instrução do usuário por conjunto de dados ou viés por informação inventada.",
      "examTip": "Observe o operador ou termo-chave do enunciado e confira sempre as exceções, a versão do software e os dados mencionados.",
      "newExample": "Em uma secretaria municipal, o servidor recebe uma situação semelhante e precisa aplicar: Sequência: Prompt=5, Viés=3, Alucinação=2, Algoritmo=1, Dataset=4.",
      "challenge": "Explique por que a alternativa escolhida atende ao problema e aponte a principal falha de uma das demais opções.",
      "tipo": "REAL",
      "origem": "REAL",
      "banca": "FUNDATEC",
      "orgao": "Prefeitura de Porto Alegre - RS",
      "ano": 2026,
      "prova": "FUNDATEC - 2026 - Prefeitura de Porto Alegre - RS - Assistente Administrativo - DEMHAB",
      "numeroQuestao": "QConcursos Q4423862",
      "fonte": {
        "natureza": "questao_de_prova",
        "identificacaoQConcursos": "Q4423862",
        "banca": "FUNDATEC",
        "orgao": "Prefeitura de Porto Alegre - RS",
        "ano": 2026,
        "provaConformePDF": "FUNDATEC - 2026 - Prefeitura de Porto Alegre - RS - Assistente Administrativo - DEMHAB",
        "numeroQuestaoOriginal": "NÃO INFORMADO NO PDF DE RESULTADOS",
        "gabaritoInformado": null,
        "situacaoGabarito": "SEM_GABARITO_DOCUMENTAL__RESOLUCAO_INDEPENDENTE",
        "origemDoTexto": "Página QConcursos salva em PDF pelo usuário, contendo enunciado, alternativas e identificação do item.",
        "arquivoPDFRecebido": "Questões de Provas - Questões de Concursos _ Qconcursos.com.pdf",
        "documentoOriginalDaBancaConferido": false,
        "autorizacaoRepublicacaoConferida": false
      },
      "revisao": {
        "resolucaoIndependente": "E",
        "resolucaoIndex": 4,
        "divergenciaGabarito": null,
        "necessitaConferenciaGabaritoOficial": true,
        "classificacaoCurricular": "INF-26-001",
        "status": "GABARITO_TECNICO_INDEPENDENTE__NAO_OFICIAL"
      },
      "observacaoTecnicaGabarito": "Resposta obtida por resolução técnica independente; o PDF do QConcursos não apresenta gabarito oficial da banca. A resposta não deve ser interpretada como confirmação documental."
    },
    "optionComments": [
      "O primeiro conceito é prompt (5), não algoritmo (1). O terceiro descreve alucinação (2), não prompt. Embora viés e dataset estejam nas posições adequadas, a associação completa falha.",
      "O primeiro conceito é instrução dada à IA, portanto prompt (5), não alucinação (2). Dataset (4) é conjunto de dados, não tendência a resultados enviesados.",
      "A segunda definição descreve viés (3), não prompt (5); a quarta descreve algoritmo (1), não dataset (4). A terceira associação com alucinação está correta, mas insuficiente.",
      "Dataset (4) é conjunto de dados de treinamento ou teste, não a instrução de entrada. Algoritmo (1) corresponde à quarta definição, não à tendência de resultados distorcidos.",
      "Prompt (5) é a instrução; viés (3) é tendência sistemática a distorções; alucinação (2) é informação inventada ou não sustentada; algoritmo (1) é procedimento de cálculo; dataset (4) é conjunto de dados."
    ]
  }
};
