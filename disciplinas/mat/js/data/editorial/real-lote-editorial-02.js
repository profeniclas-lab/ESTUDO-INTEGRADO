/** Fase 2E.2 — revisão de feedback, MAT 04/05. */
export const EDITORIAL_02 = {
  "Q-REAL-MAT-L04-0001": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0001",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "media",
      "topic": "Sistema de equações por turnos",
      "stem": "No turno vespertino, o número de matriculados é de 44 alunos.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Certo: o sistema resulta em 44 matriculados à tarde.",
        "Errado não procede: 22 homens e 22 mulheres totalizam 44."
      ],
      "explanation": "Sejam x e y os homens dos turnos matutino e vespertino. As mulheres são 3x e y. Logo x+y=36 e 4x+2y=100. Substituindo y=36−x: 2x+72=100, x=14 e y=22. O vespertino tem 22+22=44 alunos.",
      "concept": "Modelagem de relações por equações lineares.",
      "trap": "Confundir número de homens com total do turno.",
      "examTip": "Defina incógnitas para um grupo e escreva os totais.",
      "newExample": "Se x+y=20 e 2x+y=30, então x=y=10.",
      "challenge": "Resolva x+y=15 e 3x+y=25.",
      "desafioResposta": "x=5, y=10.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 21,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "CERTO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "textoBaseId": "TXT-REAL-MAT-L04-0001"
    },
    "optionComments": [
      "Se x e y são homens de manhã e tarde, x+y=36. Mulheres são 3x e y, logo 4x+2y=100. Substituindo y=36−x, obtém-se x=14 e y=22; à tarde há 44 alunos.",
      "Marcar Errado significaria negar a solução do sistema: manhã tem 14 homens e 42 mulheres; tarde tem 22 homens e 22 mulheres. A soma da tarde é exatamente 44."
    ]
  },
  "Q-REAL-MAT-L04-0002": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0002",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "media",
      "topic": "Produto de escolhas em grupos distintos",
      "stem": "O número de duplas distintas que podem ser formadas com exatamente 2 alunos, sendo um homem do turno matutino e um homem do turno vespertino, é inferior a 300.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Certo seria incorreto: 308 é maior que 300.",
        "Errado: existem 308 pares distintos."
      ],
      "explanation": "O sistema dos turnos fornece 14 homens no matutino e 22 no vespertino. Uma dupla exige um de cada, dando 14×22=308. Como 308 não é inferior a 300, a assertiva é falsa.",
      "concept": "Princípio multiplicativo para escolhas em conjuntos distintos.",
      "trap": "Dividir por dois indevidamente: a origem de cada integrante distingue a escolha.",
      "examTip": "Multiplique as possibilidades das duas etapas.",
      "newExample": "3 alunos de uma classe e 4 de outra formam 12 pares entre classes.",
      "challenge": "Com 12 pessoas de A e 15 de B, quantas duplas entre grupos?",
      "desafioResposta": "180.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 24,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "ERRADO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "textoBaseId": "TXT-REAL-MAT-L04-0001"
    },
    "optionComments": [
      "Afirmar que o total é inferior a 300 ignora o princípio multiplicativo: 14 escolhas de homem matutino e 22 de vespertino geram 308 duplas distintas.",
      "Cada um dos 14 homens da manhã pode formar dupla com qualquer um dos 22 da tarde. São 14×22=308, superior a 300; portanto o item é falso."
    ]
  },
  "Q-REAL-MAT-L04-0003": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0003",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "facil",
      "topic": "Moda",
      "stem": "A moda dos comprimentos dos peixes é igual a 45 cm.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Certo: 45 aparece três vezes.",
        "Errado não procede: nenhum outro valor tem frequência maior."
      ],
      "explanation": "45 aparece três vezes; 58 e 60 aparecem duas vezes cada; 47, 52 e 70 aparecem uma vez. O valor mais frequente é 45 cm.",
      "concept": "Moda é o valor de frequência máxima.",
      "trap": "Confundir moda com maior valor.",
      "examTip": "Conte as repetições.",
      "newExample": "Em 2, 2, 3, 5, a moda é 2.",
      "challenge": "Moda de 1, 3, 3, 7, 7, 7?",
      "desafioResposta": "7.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 28,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "CERTO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "textoBaseId": "TXT-REAL-MAT-L04-0003"
    },
    "optionComments": [
      "Contando as ocorrências, 45 aparece três vezes; 58 e 60, duas vezes cada; 47, 52 e 70, uma vez. A moda é o valor mais frequente, 45 cm.",
      "A alternativa Errado negaria a frequência máxima de 45 cm. Moda não significa valor central nem média: basta comparar as contagens, e três ocorrências superam as demais."
    ]
  },
  "Q-REAL-MAT-L04-0004": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0004",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "media",
      "topic": "Mediana com quantidade par",
      "stem": "A mediana dos comprimentos dos peixes é superior a 52 cm.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Certo: a mediana é 55 cm.",
        "Errado não procede: 52 é apenas o quinto valor; é preciso também o sexto."
      ],
      "explanation": "Ordene: 45,45,45,47,52,58,58,60,60,70. Há dez valores; os centrais são 52 e 58. Mediana=(52+58)/2=55 cm, superior a 52. A banca retificou o item para Certo.",
      "concept": "Para n par, a mediana é a média dos dois valores centrais ordenados.",
      "trap": "Escolher só um termo central ou não ordenar.",
      "examTip": "Localize posições n/2 e n/2+1.",
      "newExample": "Mediana de 2,4,6,10 é 5.",
      "challenge": "Mediana de 9,2,7,4?",
      "desafioResposta": "5,5: (4+7)/2.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 29,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "CERTO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "textoBaseId": "TXT-REAL-MAT-L04-0003"
    },
    "optionComments": [
      "Ordenando os dez valores, temos 45,45,45,47,52,58,58,60,60,70. Os dois centrais são 52 e 58; a mediana é (52+58)/2=55, superior a 52.",
      "Escolher Errado pode resultar de tomar apenas o quinto valor, 52. Com quantidade par de observações, é necessário calcular a média do quinto e sexto valores, que dá 55."
    ]
  },
  "Q-REAL-MAT-L04-0005": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0005",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "facil",
      "topic": "Média aritmética e desigualdade estrita",
      "stem": "A média dos comprimentos dos peixes é superior a 54 cm.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Certo não procede: 54 não é maior que 54.",
        "Errado: a média é exatamente 54 cm."
      ],
      "explanation": "A soma é 540 cm. Dividindo por 10, a média é exatamente 54 cm. O enunciado diz superior a 54, e igualdade não satisfaz essa condição.",
      "concept": "Média aritmética = soma dividida pela quantidade.",
      "trap": "Confundir maior que com maior ou igual.",
      "examTip": "Confira o operador de comparação após calcular.",
      "newExample": "A média de 2,4,6 é 4, não superior a 4.",
      "challenge": "Média de 12, 15, 18 e 19?",
      "desafioResposta": "16.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 30,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "ERRADO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "textoBaseId": "TXT-REAL-MAT-L04-0003"
    },
    "optionComments": [
      "A soma dos comprimentos é 45×3+58×2+60×2+47+52+70=540. Dividindo por dez, resulta exatamente 54; a palavra superior exclui igualdade.",
      "A média aritmética é 540÷10=54 cm. Como 54 não é estritamente maior que 54, a afirmação de superioridade é falsa."
    ]
  },
  "Q-REAL-MAT-L04-0006": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0006",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Reajustes sucessivos",
      "stem": "Um serviço de streaming custava R$ 50,00 em janeiro. No mês seguinte, o preço aumentou 8%. Logo após, em março, entrou um imposto que elevou o valor final em mais 5% (sobre o novo preço já reajustado). O preço do serviço de streaming em abril do mesmo ano, em reais, é igual a:",
      "options": [
        "R$ 50,70.",
        "R$ 52,30.",
        "R$ 54,20.",
        "R$ 56,70.",
        "R$ 58,40."
      ],
      "answer": 3,
      "optionComments": [
        "50,70 não corresponde aos dois reajustes.",
        "52,30 é menor que o preço de fevereiro (54).",
        "54,20 é menor que 54+2,70.",
        "56,70 é o produto 50×1,08×1,05.",
        "58,40 supera o preço após os dois fatores."
      ],
      "explanation": "Após 8%: 50×1,08=54. Após mais 5% sobre 54: 54×1,05=56,70. Sem outro reajuste informado, esse é o preço em abril.",
      "concept": "Multiplique fatores percentuais sucessivos, cada qual sobre a nova base.",
      "trap": "Somar 8% e 5% como se a base fosse fixa.",
      "examTip": "Converta cada aumento p% em fator 1+p/100.",
      "newExample": "100 com aumentos de 10% e 20% resulta em 132.",
      "challenge": "200 com aumentos de 5% e 10%?",
      "desafioResposta": "231.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 11,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "5",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=13",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "R$ 50,70 representa aumento de apenas 1,4% sobre 50. O reajuste inicial de 8% já eleva o preço a R$ 54, antes do imposto.",
      "R$ 52,30 fica abaixo dos R$ 54 obtidos após o primeiro reajuste. O segundo acréscimo é de 5% sobre 54, não um desconto.",
      "R$ 54,20 ultrapassa o primeiro preço reajustado em apenas vinte centavos. O imposto é 54×0,05=2,70 reais, não R$ 0,20.",
      "O preço aumenta para 50×1,08=54 reais. Aplicando o imposto à nova base: 54×1,05=56,70 reais. Não há reajuste posterior informado.",
      "R$ 58,40 representaria aumento acumulado de 16,8%. Os fatores sucessivos 1,08×1,05=1,134 correspondem a aumento de 13,4%, resultando em R$ 56,70."
    ]
  },
  "Q-REAL-MAT-L04-0007": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0007",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Proporcionalidade composta direta",
      "stem": "O consumo de energia de um data center é diretamente proporcional à quantidade de servidores em operação e ao tempo de funcionamento. Considerando 80 servidores operando durante 24 horas, o consumo registrado foi de 1.920 kWh em um único dia. Em outro dia, o data center funcionou por 18 horas com 120 servidores ativos. Sabendo que todos os servidores apresentam o mesmo desempenho, conclui-se que o consumo, em kWh, nesse novo dia corresponde a:",
      "options": [
        "2.160.",
        "1.980.",
        "3.420.",
        "2.800.",
        "2.440."
      ],
      "answer": 0,
      "optionComments": [
        "2160 é o produto de 120 servidores por 18 horas e 1 kWh por servidor-hora.",
        "1980 não corresponde a 2160 servidor-horas.",
        "3420 excede o produto correto.",
        "2800 também excede o produto correto.",
        "2440 não satisfaz a taxa unitária."
      ],
      "explanation": "Por servidor-hora, o consumo é 1920/(80×24)=1 kWh. No novo dia: 120×18×1=2160 kWh. Equivalentemente, 1920×(120/80)×(18/24)=2160.",
      "concept": "Grandezas diretamente proporcionais a dois fatores.",
      "trap": "Alterar somente uma das duas grandezas.",
      "examTip": "Calcule a taxa por unidade de cada fator.",
      "newExample": "4 máquinas por 5 h produzem 100 peças: 5 peças/máquina-hora.",
      "challenge": "6 máquinas com essa taxa por 3 h produzem quanto?",
      "desafioResposta": "90 peças.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 12,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "5",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=13",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "Cada servidor-hora consome 1.920÷(80×24)=1 kWh. Com 120 servidores durante 18 horas, o consumo é 120×18×1=2.160 kWh.",
      "1.980 kWh corresponderiam a 110 servidores durante 18 horas, à taxa unitária calculada. O novo dia utiliza 120 servidores, totalizando 2.160.",
      "3.420 kWh excedem o consumo de 120 servidores operando durante 24 horas, que seria 2.880. O tempo efetivo é menor, apenas 18 horas.",
      "2.800 kWh implicariam cerca de 23,33 horas com 120 servidores e consumo unitário de 1 kWh. O período informado foi de 18 horas.",
      "2.440 kWh não respeitam o produto dos dois fatores proporcionais: 1.920×(120/80)×(18/24)=2.160. A redução do tempo compensa parte do aumento de servidores."
    ]
  },
  "Q-REAL-MAT-L04-0008": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0008",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "População e amostra",
      "stem": "A Estatística é um ramo da Matemática Aplicada que reúne técnicas para coletar, organizar, analisar e interpretar dados, permitindo a tomada de decisões fundamentadas. Em um órgão público com 480 servidores, o setor administrativo selecionou 120 servidores, de forma aleatória, para responder a um questionário sobre satisfação no trabalho. Tendo por base o exposto, assinale a alternativa que identifica corretamente a população estatística dessa pesquisa.",
      "options": [
        "Os 120 servidores que responderam ao questionário.",
        "Apenas os servidores do setor administrativo.",
        "O total de 480 servidores do órgão público.",
        "Somente os servidores que manifestaram insatisfação.",
        "O conjunto de respostas obtidas como ausentes no questionário."
      ],
      "answer": 2,
      "optionComments": [
        "120 é o tamanho da amostra.",
        "O setor administrativo organizou a pesquisa; não limita a população.",
        "480 servidores formam o universo pesquisado.",
        "Restringir a população aos insatisfeitos introduziria viés.",
        "Respostas ausentes não são a população de servidores."
      ],
      "explanation": "A população é o universo sobre o qual se pretende concluir: os 480 servidores do órgão. Os 120 selecionados constituem a amostra.",
      "concept": "População é o conjunto de unidades de interesse; amostra é o subconjunto observado.",
      "trap": "Confundir quem conduz a pesquisa com quem integra o universo.",
      "examTip": "Pergunte sobre qual conjunto a pesquisa busca inferir.",
      "newExample": "Uma escola de 600 alunos pesquisa 50: população 600, amostra 50.",
      "challenge": "Uma cidade com 5000 moradores pesquisa 250; qual a população?",
      "desafioResposta": "5000 moradores.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 49,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "13",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=40",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "Os 120 participantes constituem a amostra, subconjunto selecionado para representar o universo. A população compreende todos os servidores sobre os quais se deseja concluir.",
      "O setor administrativo conduziu a pesquisa, mas não delimita seu universo. Os servidores selecionados pertencem ao órgão inteiro, cuja população possui 480 integrantes.",
      "População é o conjunto completo de unidades de interesse da pesquisa. Como se busca estudar satisfação dos servidores do órgão, são os 480 servidores.",
      "Servidores insatisfeitos formariam uma categoria de resposta ou subgrupo da população. A pesquisa investiga satisfação em geral, sem restringir previamente o universo a esse grupo.",
      "Respostas ausentes correspondem a dados faltantes e podem afetar a análise. Não representam a população, constituída pelas pessoas a que se referem as observações."
    ]
  },
  "Q-REAL-MAT-L04-0009": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0009",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Variáveis quantitativas e qualitativas",
      "stem": "Em um levantamento realizado pelo setor de pessoal de uma instituição pública, foram coletadas as seguintes informações dos servidores: estado civil, grau de instrução, número de dependentes, salário mensal e idade. Tendo por base o exposto, marque a alternativa que apresenta apenas variáveis classificadas como quantitativas.",
      "options": [
        "Estado civil, grau de instrução e idade.",
        "Estado civil, número de dependentes e salário mensal.",
        "Grau de instrução, estado civil e salário mensal.",
        "Número de dependentes, salário mensal e idade.",
        "Idade, grau de instrução e estado civil."
      ],
      "answer": 3,
      "optionComments": [
        "A inclui estado civil e grau de instrução, qualitativas.",
        "B inclui estado civil, qualitativa.",
        "C inclui duas variáveis qualitativas.",
        "D inclui apenas quantidades e medidas.",
        "E inclui grau de instrução e estado civil, qualitativas."
      ],
      "explanation": "Número de dependentes, salário e idade expressam quantidades numéricas. Estado civil é qualitativa nominal; grau de instrução é qualitativa ordinal. Apenas D reúne três variáveis quantitativas.",
      "concept": "Variáveis quantitativas medem ou contam; qualitativas classificam.",
      "trap": "Tratar uma categoria ordinal como quantidade só por ser ordenável.",
      "examTip": "Separe categorias de valores com significado aritmético.",
      "newExample": "Número de irmãos é quantitativa discreta; cor dos olhos é qualitativa nominal.",
      "challenge": "Altura, município e número de filhos: quais quantitativas?",
      "desafioResposta": "Altura e número de filhos.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 50,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "13",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=40",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "Estado civil é categoria nominal; grau de instrução é categoria ordinal. Apenas idade, nessa lista, expressa quantidade numérica, portanto a combinação não atende ao requisito.",
      "Dependentes e salário são quantitativos, mas estado civil distingue categorias sem ordem numérica. A presença dessa variável nominal invalida a lista.",
      "Grau de instrução possui categorias ordenáveis e estado civil possui categorias nominais. Salário é quantitativo, porém os outros dois não o são.",
      "Número de dependentes é contagem discreta; salário e idade expressam medidas quantitativas. A idade pode ser registrada em anos completos ou medida com maior precisão.",
      "Idade é quantitativa, mas escolaridade é qualitativa ordinal e estado civil qualitativa nominal. A alternativa mistura os dois tipos de variável."
    ]
  },
  "Q-REAL-MAT-L04-0010": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0010",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Moda de frequência diária",
      "stem": "A Secretaria Municipal de Educação registrou o número de solicitações de material escolar recebidas durante uma semana:\nSegunda: 15 solicitações\nTerça: 22 solicitações\nQuarta: 15 solicitações\nQuinta: 18 solicitações\nSexta: 15 solicitações\nAssim, podemos afirmar que a moda do número de solicitações diárias é:",
      "options": [
        "15 solicitações.",
        "17 solicitações.",
        "18 solicitações.",
        "22 solicitações.",
        "25 solicitações."
      ],
      "answer": 0,
      "optionComments": [
        "15 é o valor mais frequente.",
        "17 não aparece na lista.",
        "18 aparece uma vez.",
        "22 aparece uma vez.",
        "25 não aparece na lista."
      ],
      "explanation": "A lista é 15,22,15,18,15. O 15 ocorre três vezes; 22 e 18 apenas uma vez. Portanto a moda é 15 solicitações.",
      "concept": "Moda é o valor que mais se repete.",
      "trap": "Escolher o máximo em vez do mais frequente.",
      "examTip": "Conte as ocorrências antes de escolher.",
      "newExample": "Em 1,5,5,8, a moda é 5.",
      "challenge": "Moda de 4,9,4,6,9,4?",
      "desafioResposta": "4.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 51,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "13",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=40",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "A lista contém 15 em segunda, quarta e sexta, ou três ocorrências. Como 18 e 22 aparecem uma vez, a moda é 15 solicitações.",
      "17 é a média: (15+22+15+18+15)÷5=85÷5=17. A questão pede moda, que identifica frequência e não o valor médio.",
      "18 ocorre apenas na quinta-feira. Embora seja um valor observado, não é o mais frequente, pois 15 aparece três vezes.",
      "22 é o maior número registrado, na terça-feira. Moda não é máximo: o valor com maior contagem de ocorrências é 15.",
      "25 sequer aparece na lista de solicitações diárias. A moda precisa ser um valor observado com frequência máxima, que neste caso é 15."
    ]
  },
  "Q-REAL-MAT-L04-0011": {
    "expected": {
      "id": "Q-REAL-MAT-L04-0011",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Raiz cúbica aplicada à média geométrica",
      "stem": "A Secretaria Municipal de Saúde está avaliando a evolução do número de consultas de pré-natal realizadas em três Unidades Básicas de Saúde (UBS) do município. Em comparação ao trimestre anterior, registrou-se o seguinte aumento no número de consultas:\nUBS Centro: 3 consultas\nUBS Jardim Esperança: 8 consultas\nUBS Litoral: 9 consultas\nPara sintetizar esse crescimento, o gestor decidiu utilizar a média geométrica, apropriada para a análise de variações multiplicativas entre valores positivos. Tendo por base os dados apresentados, assinale a alternativa que corresponde à média geométrica dos valores 3, 8 e 9.",
      "options": [
        "4.",
        "5.",
        "6.",
        "9.",
        "12."
      ],
      "answer": 2,
      "optionComments": [
        "4³=64, não 216.",
        "5³=125, não 216.",
        "6³=216, portanto a raiz cúbica é 6.",
        "9³=729, não 216.",
        "12³=1728, não 216."
      ],
      "explanation": "A média geométrica de três números positivos é a raiz cúbica do produto. 3×8×9=216 e 6³=216. Logo a média geométrica é 6.",
      "concept": "A média geométrica de n valores positivos é a raiz n-ésima do produto; aqui a habilidade central é a raiz cúbica.",
      "trap": "Usar média aritmética (soma/3).",
      "examTip": "Multiplique os valores e verifique a potência da opção.",
      "newExample": "Média geométrica de 2,4,8 é ∛64=4.",
      "challenge": "Média geométrica de 1,8,27?",
      "desafioResposta": "6, pois ∛216=6.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 52,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "13",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=13",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "A média geométrica exige raiz cúbica de 3×8×9=216. Como 4³=64, o valor 4 não reproduz o produto observado.",
      "O cubo de 5 é 125, inferior a 216. A média geométrica de três valores positivos é o número cujo cubo iguala seu produto.",
      "Multiplicando 3×8×9, obtém-se 216. Como 6×6×6=216, a raiz cúbica e a média geométrica valem 6.",
      "9 é o maior valor da lista; 9³=729, não 216. A média geométrica incorpora todos os três valores pelo produto.",
      "12 é maior que todos os valores e 12³=1.728. A média geométrica dos três números positivos deve ficar entre o mínimo e o máximo."
    ]
  },
  "Q-REAL-MAT-L05-0002": {
    "expected": {
      "id": "Q-REAL-MAT-L05-0002",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Soma de frações de um dia",
      "stem": "Se uma pessoa passa 1/3 do dia dormindo, 1/3 trabalhando, 1/12 se locomovendo, 1/8 preparando comida e cuidando da casa e 1/10 com redes sociais, quanto tempo lhe sobrará em um dia se nenhuma dessas atividades for feita concomitantemente?",
      "options": [
        "60 min",
        "40 min",
        "36 min",
        "6 min",
        "30 min"
      ],
      "answer": 2,
      "optionComments": [
        "60 min correspondem a 1/24 do dia, não 1/40.",
        "40 min excedem o saldo de 36 minutos.",
        "36 min correspondem exatamente a 1/40 de 1440.",
        "6 min correspondem a 1/240 do dia.",
        "30 min correspondem a 1/48 do dia."
      ],
      "explanation": "Somamos as frações, pois as atividades não se sobrepõem. O MMC de 3, 12, 8 e 10 é 120. Logo 1/3+1/3+1/12+1/8+1/10=(40+40+10+15+12)/120=117/120. Sobra 3/120=1/40 do dia. Um dia tem 24×60=1440 minutos; 1440/40=36 minutos. Conferência: 480+480+120+180+144=1404; 1440−1404=36.",
      "concept": "Frações de um mesmo todo podem ser somadas com denominador comum; o saldo é 1 menos a soma.",
      "trap": "Somar denominadores ou converter horas para minutos incorretamente.",
      "examTip": "Se houver denominadores difíceis, converta cada parte diretamente em minutos.",
      "newExample": "De uma hora, 1/3 e 1/4 são usados: 20+15=35 minutos; sobram 25.",
      "challenge": "Em 120 minutos, usa-se 1/3 e 1/5 sem sobreposição. Quanto sobra?",
      "desafioResposta": "120−40−24=56 minutos.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 13,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "Um dia possui 1.440 minutos. Sessenta minutos livres corresponderiam a 1/24 do dia, mas as frações ocupam 117/120 e deixam somente 1/40.",
      "Quarenta minutos não são o resultado de converter a fração restante: 1−117/120=3/120=1/40. Dividindo 1.440 por 40, obtém-se 36.",
      "Com denominador 120, as frações somam (40+40+10+15+12)/120=117/120. Sobram 3/120=1/40 de 1.440 minutos, isto é, 36 minutos.",
      "Seis minutos representariam 1/240 do dia. A fração livre é 3/120=1/40, seis vezes maior que essa fração.",
      "Trinta minutos correspondem a 1/48 do dia. A soma das atividades deixa 1/40, que equivale a 36 minutos, e não meia hora."
    ]
  },
  "Q-REAL-MAT-L05-0003": {
    "expected": {
      "id": "Q-REAL-MAT-L05-0003",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "dificil",
      "topic": "Inequação com restrição de números inteiros",
      "stem": "Guiomar possui uma coleção de mídias físicas que não chega a 1.000 itens, composta por LPs, CDs e DVDs. Sabendo que o número de CDs é 6 vezes maior do que o número de LPs e que o número de DVDs é dez vezes menor do que o número de CDs, o número máximo de itens dessa coleção é:",
      "options": [
        "988",
        "990",
        "992",
        "993",
        "994"
      ],
      "answer": 0,
      "optionComments": [
        "988=38×26 satisfaz todas as quantidades inteiras e o limite.",
        "990 não é múltiplo de 38.",
        "992 não é múltiplo de 38.",
        "993 não é múltiplo de 38.",
        "994 não é múltiplo de 38."
      ],
      "explanation": "Se L é a quantidade de LPs, CDs=6L e DVDs=6L/10=3L/5 (interpretação multiplicativa usual empregada pela banca). Como DVDs é inteiro, L deve ser múltiplo de 5: escreva L=5k. Assim, CDs=30k e DVDs=3k, e o total é 38k. A condição é 38k<1000, logo k<1000/38≈26,3158. O maior inteiro é 26; total 38×26=988. Conferência: 130 LPs, 780 CDs e 78 DVDs somam 988; o próximo total seria 1026.",
      "concept": "Inequações lineares com incógnitas inteiras exigem verificar divisibilidade e limite estrito.",
      "trap": "Arredondar o total contínuo sem exigir quantidades inteiras.",
      "examTip": "Reduza as proporções a uma unidade mínima inteira, depois maximize o número de unidades.",
      "newExample": "Se A:B:C=2:3:5 e total<94, o máximo é 90 (9 grupos de 10).",
      "challenge": "Se A:B:C=3:4:2 e total<100, qual o total máximo?",
      "desafioResposta": "99: 11 grupos de 9.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 14,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "Para LPs inteiros e DVDs inteiros, L=5k, CDs=30k e DVDs=3k. Total=38k. O maior k com 38k<1.000 é 26, dando 988 itens.",
      "990 não é múltiplo de 38: 38×26=988 e 38×27=1.026. A relação entre mídias exige que todos os totais possíveis sejam múltiplos de 38.",
      "992 excede 988, mas não alcança o próximo múltiplo permitido, 1.026. Não é possível completar essa diferença sem violar as proporções inteiras.",
      "993 não admite divisão inteira por 38. As quantidades de LPs, CDs e DVDs devem obedecer à razão 5:30:3, exigindo total de 38 partes iguais.",
      "994 é inferior a 1.000, mas não é múltiplo de 38. O maior total compatível com as quantidades inteiras é 38×26=988."
    ]
  },
  "Q-REAL-MAT-L05-0004": {
    "expected": {
      "id": "Q-REAL-MAT-L05-0004",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Distinção entre taxa nominal e taxa real",
      "stem": "A taxa de juro real é um conceito fundamental na análise econômica e financeira. Sobre esse conceito, assinale a alternativa CORRETA:",
      "options": [
        "Corresponde à taxa nominal acrescida da inflação.",
        "Representa a taxa nominal descontada da inflação.",
        "É sempre maior que a taxa nominal.",
        "Considera apenas a variação do poder de compra, desconsiderando juros.",
        "Aplica-se exclusivamente a operações de crédito público."
      ],
      "answer": 1,
      "optionComments": [
        "A soma inflação à taxa nominal, em vez de descontá-la.",
        "B descreve o ajuste da taxa nominal pela inflação.",
        "C é falsa: com inflação positiva e taxa nominal maior que −100%, a taxa real é menor que a nominal.",
        "D omite a taxa nominal, indispensável para calcular a taxa real.",
        "E é falsa: a relação não se limita ao crédito público."
      ],
      "explanation": "A taxa nominal mede a variação monetária; a taxa real mede a variação após corrigir a inflação no mesmo período. Com i nominal e π inflação, a taxa real r satisfaz 1+r=(1+i)/(1+π), logo r=(1+i)/(1+π)−1. A alternativa B expressa o conceito; a subtração i−π é apenas aproximação para taxas pequenas. Exemplo: nominal 10%, inflação 5%, real=1,10/1,05−1≈4,76%, não exatamente 5%.",
      "concept": "Taxa real é a taxa nominal corrigida pela inflação; a comparação exige períodos iguais.",
      "trap": "Confundir ajuste da inflação com mera subtração exata de percentuais.",
      "examTip": "Divida fatores de crescimento quando o cálculo exato for solicitado.",
      "newExample": "Taxa nominal 8% e inflação 8% dão taxa real zero: 1,08/1,08−1=0.",
      "challenge": "Taxa nominal de 12% e inflação de 4% no mesmo período: qual a taxa real?",
      "desafioResposta": "1,12/1,04−1≈7,69%.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 31,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "14",
        "disciplinaOriginal": "Assistente em Administração - Conhecimentos Específicos",
        "gabaritoTXT": "B",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "Somar inflação à taxa nominal aumenta a taxa em vez de corrigir o efeito da perda de poder de compra. Com 10% nominais e 5% de inflação, a real é aproximadamente 4,76%, não 15%.",
      "A taxa real desconta o efeito inflacionário: r=(1+i)/(1+π)−1. A subtração nominal menos inflação é aproximação; com 10% e 5%, o resultado exato é 4,76%.",
      "Com inflação positiva, a taxa real costuma ser menor que a nominal, pois parte do rendimento apenas recompõe poder de compra. Deflação pode produzir relação diferente.",
      "A taxa real mede a variação do poder de compra do rendimento, considerando simultaneamente juros nominais e inflação. Não se limita à inflação isolada.",
      "A taxa real aplica-se a investimentos, empréstimos e comparações de rendimentos em geral, públicos ou privados. Não se restringe ao crédito público."
    ]
  },
  "Q-REAL-MAT-L05-0005": {
    "expected": {
      "id": "Q-REAL-MAT-L05-0005",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Média, mediana e moda",
      "stem": "Em uma análise estatística, um servidor avaliou o número de atendimentos realizados pela coordenadoria ao longo de cinco dias consecutivos, obtendo os seguintes valores: 10, 12, 12, 15 e 21. Com base nesses dados, assinale a alternativa CORRETA quanto às medidas de tendência central.",
      "options": [
        "A média é 14, a mediana é 12 e a moda é 12.",
        "A média é 12, a mediana é 14 e a moda é 21.",
        "A média é 14, a mediana é 15 e a moda é zero.",
        "A média é 12, a mediana é 12 e a moda é 15.",
        "A média é 14, a mediana é 12 e não há moda."
      ],
      "answer": 0,
      "optionComments": [
        "A contém as três medidas corretas: 14, 12 e 12.",
        "B troca média e mediana e indica 21, que ocorre só uma vez, como moda.",
        "C erra a mediana e a moda: ambas são 12.",
        "D erra a média (14) e a moda (12).",
        "E ignora a repetição de 12, que é a moda."
      ],
      "explanation": "Some os cinco valores: 10+12+12+15+21=70. Média=70/5=14. A lista já está ordenada; o valor da terceira posição, central, é 12. O número 12 ocorre duas vezes e os demais uma vez; a moda é 12.",
      "concept": "Média é soma/quantidade; mediana é o centro da lista ordenada; moda é o valor mais frequente.",
      "trap": "Confundir o valor central com a média ou com o maior valor.",
      "examTip": "Calcule as três medidas separadamente e compare cada alternativa.",
      "newExample": "Em 2,3,3,4,8, a média é 4, a mediana 3 e a moda 3.",
      "challenge": "Calcule as três medidas de 1,2,2,5,10.",
      "desafioResposta": "Média 4; mediana 2; moda 2.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 32,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "14",
        "disciplinaOriginal": "Assistente em Administração - Conhecimentos Específicos",
        "gabaritoTXT": "A",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "A soma é 70; dividindo por cinco resulta média 14. O terceiro valor ordenado é 12, a mediana. Como 12 aparece duas vezes, também é a moda.",
      "A média é 70÷5=14, não 12. Mediana é o terceiro termo da lista ordenada, 12; 21 é o máximo, não a moda.",
      "A média 14 está correta, mas a mediana é o terceiro termo, 12, não 15. Existe moda: 12 aparece duas vezes.",
      "Mediana 12 está correta, porém a média é 14 e a moda é 12. O valor 15 aparece apenas uma vez, sem frequência máxima.",
      "Média 14 e mediana 12 estão corretas. A afirmação de ausência de moda é falsa porque 12 aparece duas vezes e os demais somente uma."
    ]
  }
};
