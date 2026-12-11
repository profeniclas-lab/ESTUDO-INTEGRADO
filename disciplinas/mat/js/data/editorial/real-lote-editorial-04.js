/** Fase 2E.2 — MAT 07. */
export const EDITORIAL_04 = {
  "Q-REAL-MAT-L07-0001": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0001",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Frações de um subconjunto",
      "stem": "No setor administrativo de uma empresa, há uma caixa com determinado número de envelopes, dos quais 3/5 são brancos. Do número total de envelopes brancos, 3/8 foram enviados para o setor A, e os 30 envelopes brancos que restaram foram enviados para o setor B. A diferença entre o número de envelopes brancos enviados aos setores B e A foi",
      "options": [
        "12.",
        "18.",
        "24.",
        "30.",
        "48."
      ],
      "answer": 0,
      "optionComments": [
        "12 é a diferença.",
        "18 é a quantidade de A.",
        "24 não é a diferença.",
        "30 é a quantidade de B.",
        "48 é o total branco."
      ],
      "explanation": "Os 30 restantes são 5/8 dos brancos; total branco=30×8/5=48. A recebeu 18, B recebeu 30; diferença=12. A fração 3/5 do total de envelopes é desnecessária.",
      "concept": "O complemento de 3/8 é 5/8.",
      "trap": "Usar 3/5 como base da diferença.",
      "examTip": "Identifique o conjunto de referência.",
      "newExample": "Se 3/4 de um grupo são 30, o total é 40.",
      "challenge": "Se 2/5 foram enviados e restam 21, quantos enviados?",
      "desafioResposta": "14.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 11,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "6",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Os 30 envelopes de B correspondem a 5/8 dos brancos. Logo o total é 30×8/5=48; A recebeu 18 e a diferença é 30−18=12.",
      "18 é a quantidade recebida por A: 48×3/8. A pergunta pede a diferença entre os setores, que é 30−18=12.",
      "Uma diferença de 24 com B=30 exigiria A=6. Mas A recebe 3/8 de 48, isto é, 18 envelopes.",
      "30 é o número de envelopes brancos enviados a B, não a diferença. É preciso subtrair os 18 enviados ao setor A.",
      "48 é o total dos envelopes brancos, pois 30 correspondem a 5/8. A diferença entre as parcelas 30 e 18 é apenas 12."
    ]
  },
  "Q-REAL-MAT-L07-0002": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0002",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Agrupamentos de tamanho máximo",
      "stem": "Em uma papelaria, há 840 sacolinhas plásticas na cor branca e 520 sacolinhas plásticas na cor azul. Todas essas sacolinhas serão colocadas em embalagens, de modo que cada embalagem terá o mesmo número de sacolinhas, sendo esse número o maior possível. Sabendo que cada embalagem só poderá ter sacolinhas de uma mesma cor, o número total de embalagens necessárias será",
      "options": [
        "30.",
        "32.",
        "34.",
        "36.",
        "38."
      ],
      "answer": 2,
      "optionComments": [
        "30 não comporta 1360 em grupos de 40.",
        "32 não comporta o total.",
        "34 são 21 brancas mais 13 azuis.",
        "36 não é a quantidade mínima.",
        "38 não é a quantidade mínima."
      ],
      "explanation": "MDC(840,520)=40, por Euclides: 840−520=320, 520−320=200, 320−200=120, 200−120=80, 120−80=40. São 840/40+520/40=21+13=34 embalagens.",
      "concept": "MDC determina o maior tamanho comum de grupos.",
      "trap": "Calcular MMC em vez de MDC.",
      "examTip": "Divida cada quantidade pelo MDC.",
      "newExample": "60 e 48 objetos: grupos de 12, total 9.",
      "challenge": "90 e 126 itens em grupos máximos de uma cor: quantos grupos?",
      "desafioResposta": "12 (MDC 18).",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 12,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "6",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Com 30 embalagens, cada uma precisaria ter 1.360÷30 sacolinhas, valor não inteiro. A quantidade por embalagem deve dividir separadamente 840 e 520.",
      "32 embalagens exigiriam 1.360÷32=42,5 sacolinhas por embalagem. Além de não inteiro, esse número ultrapassa o máximo divisor comum 40.",
      "O maior divisor comum de 840 e 520 é 40: 840=21×40 e 520=13×40. Assim são 21+13=34 embalagens.",
      "36 embalagens corresponderiam a 1.360÷36 sacolinhas por embalagem, que não é inteiro. Com o máximo de 40 por embalagem, são necessárias 34.",
      "38 embalagens exigiriam 1.360÷38 sacolinhas por embalagem, valor não inteiro. O MDC de 840 e 520 determina agrupamentos de 40."
    ]
  },
  "Q-REAL-MAT-L07-0003": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0003",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Preço à vista versus parcelado",
      "stem": "O preço de um produto, quando dividido em 3 parcelas iguais, sofre um aumento de 10% sobre o valor da etiqueta, mas, se for pago à vista, ele terá um desconto de 5% sobre o valor da etiqueta. Uma pessoa comprou esse produto e parcelou em 3 vezes, pagando R$ 440,00 em cada parcela. A diferença entre o valor desse produto quando pago em 3 parcelas e o valor dele à vista é de",
      "options": [
        "R$ 60,00.",
        "R$ 90,00.",
        "R$ 120,00.",
        "R$ 150,00.",
        "R$ 180,00."
      ],
      "answer": 4,
      "optionComments": [
        "60 é o desconto sobre a etiqueta.",
        "90 não é a diferença.",
        "120 é o acréscimo sobre a etiqueta.",
        "150 resulta de uma base incorreta.",
        "180=1320−1140."
      ],
      "explanation": "Parcelado=3×440=1320. Etiqueta=1320/1,10=1200. À vista=1200×0,95=1140. Diferença=180.",
      "concept": "Compare pagamentos pela base comum, sem supor juros adicionais.",
      "trap": "Aplicar 5% ao total parcelado.",
      "examTip": "Recupere o preço da etiqueta antes de calcular desconto.",
      "newExample": "Etiqueta 1000; parcelado +8%, à vista −2%: diferença 100.",
      "challenge": "Parcelado 660 (+10%), à vista −5% da etiqueta: diferença?",
      "desafioResposta": "90.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 13,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "6",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "R$ 60 é o desconto à vista, calculado por 1.200×0,05. Falta incluir o acréscimo de R$ 120 do pagamento parcelado na comparação.",
      "R$ 90 não representa a soma do acréscimo e do desconto incidentes sobre a etiqueta. A diferença é 15% de R$ 1.200, ou R$ 180.",
      "R$ 120 é o acréscimo do parcelamento em relação à etiqueta, pois 1.200×0,10=120. A compra à vista ainda recebe desconto de R$ 60.",
      "R$ 150 equivaleriam a 15% de R$ 1.000, mas a etiqueta é 1.320÷1,10=1.200. Os dois percentuais incidem sobre esse preço.",
      "Três parcelas de 440 totalizam 1.320. A etiqueta é 1.320÷1,10=1.200 e o preço à vista é 1.200×0,95=1.140. Diferença: 180 reais."
    ]
  },
  "Q-REAL-MAT-L07-0004": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0004",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Mudança de razão entre filiais",
      "stem": "Uma empresa abriu 2 filiais, A e B, que juntas têm 72 funcionários, sendo que a razão entre o número de funcionários da filial A para o número de funcionários da filial B é 3/5. No mês de abril, foi contratado determinado número de funcionários para a filial A e nenhum funcionário para a filial B, e, dessa forma, a razão citada passou a ser 2/3. O número de funcionários contratados para a filial A, em abril, foi",
      "options": [
        "7.",
        "6.",
        "5.",
        "4.",
        "3."
      ],
      "answer": 4,
      "optionComments": [
        "7 daria 34/45.",
        "6 daria 33/45.",
        "5 daria 32/45.",
        "4 daria 31/45.",
        "3 dá 30/45=2/3."
      ],
      "explanation": "A=72×3/8=27; B=45. A nova quantidade é 45×2/3=30; contratados=3.",
      "concept": "Razão de 3:5 divide o total em oito partes.",
      "trap": "Manter o total 72 após contratar.",
      "examTip": "A filial B é constante.",
      "newExample": "Total 40, razão 1:3: A=10 e B=30.",
      "challenge": "A=10, B=30; A passa a metade de B. Quantas contratações?",
      "desafioResposta": "5.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 14,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "7",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Inicialmente A tem 27 e B tem 45 funcionários. Contratar sete deixaria A com 34, cuja razão 34/45 não é 2/3.",
      "Seis contratações elevariam A de 27 para 33. A razão seria 33/45=11/15, superior à razão pretendida de 2/3.",
      "Cinco novos funcionários levariam A a 32. Como B permanece com 45, o numerador necessário é 45×2/3=30, não 32.",
      "Quatro contratações deixariam A com 31 funcionários e B com 45. A razão requerida exige precisamente 30 funcionários em A.",
      "A razão inicial 3:5 divide 72 em oito partes de 9. A=27, B=45. Para A/B=2/3, A deve ser 30; portanto contratam-se três."
    ]
  },
  "Q-REAL-MAT-L07-0005": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0005",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Produtividade de impressoras",
      "stem": "Em uma gráfica, 5 impressoras de mesma eficiência, trabalhando juntas e sem interrupções, imprimem 6.000 folhetos em 27 minutos. O tempo necessário para imprimir 20.000 desses folhetos, utilizando somente 3 dessas impressoras, também trabalhando juntas e sem interrupções, será de",
      "options": [
        "1 hora e 50 minutos.",
        "2 horas e 30 minutos.",
        "2 horas e 50 minutos.",
        "3 horas e 20 minutos.",
        "3 horas e 30 minutos."
      ],
      "answer": 1,
      "optionComments": [
        "110 min não basta.",
        "150 min satisfaz ambas as proporções.",
        "170 min excede o necessário.",
        "200 min excede o necessário.",
        "210 min excede o necessário."
      ],
      "explanation": "Tempo=27×(20000/6000)×(5/3)=150 min=2h30. Mais folhetos aumentam tempo, menos impressoras também.",
      "concept": "Tempo diretamente proporcional à quantidade e inversamente à capacidade.",
      "trap": "Inverter a razão das impressoras.",
      "examTip": "Separe efeitos diretos e inversos.",
      "newExample": "4 máquinas fazem 1000 em 20 min; 2 fazem em 40 min.",
      "challenge": "3 máquinas fazem 300 em 10 min; 2 fazem 600 em quanto tempo?",
      "desafioResposta": "30 min.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 15,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "7",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Uma hora e cinquenta minutos são 110 minutos. Com três impressoras, esse tempo produziria 6.000×(3×110)/(5×27)≈14.667 folhetos, insuficientes.",
      "O tempo varia diretamente com a quantidade e inversamente com o número de impressoras: 27×20.000/6.000×5/3=150 minutos, ou 2h30.",
      "Duas horas e cinquenta minutos são 170 minutos, vinte a mais do que o necessário. A produção é proporcional a impressoras vezes minutos.",
      "Três horas e vinte minutos equivalem a 200 minutos. A regra de três composta fornece 150 minutos, pois três impressoras precisam de 450 impressora-minutos.",
      "Três horas e trinta minutos são 210 minutos, uma hora acima do necessário. Com produtividade constante, 20.000 folhetos exigem 450 impressora-minutos, divididos por três."
    ]
  },
  "Q-REAL-MAT-L07-0006": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0006",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Equação de duas embalagens",
      "stem": "Em uma editora, há um lote de livros que serão embalados em caixas, de modo que todas as caixas fiquem com o mesmo número de livros. Se forem colocados 34 livros em cada caixa, 2 livros ficarão de fora; mas se forem colocados 30 livros em cada caixa, será utilizada uma caixa a mais, porém nenhum livro ficará fora das caixas. O número de livros desse lote é",
      "options": [
        "150.",
        "180.",
        "210.",
        "240.",
        "270."
      ],
      "answer": 3,
      "optionComments": [
        "150 deixa resto 14 por 34.",
        "180 deixa resto 10.",
        "210 deixa resto 6.",
        "240 deixa resto 2 e usa 8 caixas de 30.",
        "270 deixa resto 32."
      ],
      "explanation": "Se x é o número de caixas com 34, então 34x+2=30(x+1). Logo 4x=28, x=7 e total=240.",
      "concept": "Iguale duas expressões do mesmo total.",
      "trap": "Esquecer a caixa adicional.",
      "examTip": "Defina x para a primeira situação.",
      "newExample": "20x+4=18(x+1) implica x=7.",
      "challenge": "25x+5=20(x+1); qual o total?",
      "desafioResposta": "80.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 16,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "7",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "150 livros preenchem cinco caixas de 30, mas 150=34×4+14. A condição exige resto dois ao usar caixas de 34, não quatorze.",
      "180 livros preenchem seis caixas de 30. Entretanto, 180=34×5+10, deixando dez livros de fora em vez de dois.",
      "210 livros correspondem a sete caixas de 30, mas 210=34×6+6. O resto exigido na configuração de 34 é dois.",
      "Se x é o número de caixas de 34, então 34x+2=30(x+1). Logo 4x=28, x=7 e 34×7+2=240.",
      "270 livros preencheriam nove caixas de 30. Dividindo por 34, temos 270=34×7+32, contrariando tanto o resto quanto a diferença de caixas."
    ]
  },
  "Q-REAL-MAT-L07-0007": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0007",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Razão e diferença de produção",
      "stem": "Duas máquinas, P e Q, fabricaram juntas, em um mesmo dia, 330 peças. Se o número de peças fabricadas pela máquina P foi igual a 7/8 do número de peças fabricadas pela máquina Q, o número de peças que a máquina Q fabricou a mais do que P, nesse dia, foi",
      "options": [
        "16.",
        "19.",
        "22.",
        "34.",
        "41."
      ],
      "answer": 2,
      "optionComments": [
        "16 não é uma parte.",
        "19 não é uma parte.",
        "22=330/15.",
        "34 excede a diferença.",
        "41 excede a diferença."
      ],
      "explanation": "P:Q=7:8, 15 partes somam 330; cada parte vale 22. P=154, Q=176, diferença=22.",
      "concept": "Partes proporcionais permitem recuperar uma diferença.",
      "trap": "Dividir 330 por 8.",
      "examTip": "Some os termos da razão.",
      "newExample": "Razão 2:3 e total 50: diferença 10.",
      "challenge": "Razão 5:7 e total 96: diferença?",
      "desafioResposta": "16.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 17,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "8",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "A diferença é uma parte na razão 7:8. Se fosse 16, o total de quinze partes seria 15×16=240, não 330.",
      "Uma diferença de 19 corresponderia a quinze partes de 19, somando 285 peças. A produção conjunta informada é de 330.",
      "A razão P:Q=7:8 representa quinze partes iguais. Cada parte vale 330÷15=22; P=154, Q=176 e Q−P=22.",
      "Diferença de 34 implicaria total de 15×34=510 peças, mantida a razão. O total observado é de 330 peças.",
      "Se Q produzisse 41 peças a mais, cada parte da razão valeria 41. Quinze partes somariam 615, acima da produção conjunta."
    ]
  },
  "Q-REAL-MAT-L07-0008": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0008",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Média com valor desconhecido",
      "stem": "A tabela apresenta o número de unidades vendidas de determinado produto de segunda a quinta-feira de uma determinada semana. Sabendo que o número de unidades vendidas na sexta-feira foi 6 unidades a mais do que a média aritmética do número de unidades vendidas de segunda a sexta-feira, é correto afirmar que a média aritmética do número de unidades vendidas de segunda a sexta-feira foi",
      "options": [
        "24.",
        "18.",
        "16.",
        "12.",
        "10."
      ],
      "answer": 3,
      "optionComments": [
        "24 exigiria soma 120.",
        "18 é a venda de sexta, não a média.",
        "16 exigiria soma 80.",
        "12 satisfaz a equação e a tabela.",
        "10 exigiria soma 50."
      ],
      "explanation": "A soma de segunda a quinta é 42. Se m é a média, sexta=m+6. Então 5m=42+m+6, 4m=48, m=12. Sexta=18.",
      "concept": "Média é soma dividida pelo número de observações.",
      "trap": "Calcular a média de apenas quatro dias.",
      "examTip": "Expresse o dado faltante pela média.",
      "newExample": "Valores 4,8 e m+3 têm média m=7,5.",
      "challenge": "Valores 6,10 e m+2 têm média m; calcule m.",
      "desafioResposta": "9.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 18,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "8",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada.",
      "imagemObrigatoria": true,
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-07/unifesp-q18-tabela.png",
          "alt": "Tabela de unidades vendidas: segunda-feira 12, terça-feira 8, quarta-feira 9, quinta-feira 13, sexta-feira valor desconhecido.",
          "obrigatoria": true,
          "legenda": "Tabela original da questão 18, página 8."
        }
      ]
    },
    "optionComments": [
      "Com média 24, sexta teria 30 unidades. Somando às 42 dos quatro primeiros dias, a média efetiva seria 72÷5=14,4, não 24.",
      "Se a média fosse 18, sexta teria 24. A soma semanal seria 66 e a média 13,2. Logo a condição não se verifica.",
      "Com média suposta 16, sexta teria 22 unidades. O total seria 42+22=64, produzindo média 12,8, não 16.",
      "Os quatro dias somam 12+8+9+13=42. Se m é a média, sexta=m+6; 5m=42+m+6, então 4m=48 e m=12.",
      "Média 10 implicaria sexta com 16 unidades. A soma dos cinco dias seria 58 e sua média 11,6, contrariando a hipótese."
    ]
  },
  "Q-REAL-MAT-L07-0009": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0009",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Volume de prisma e perímetro da base",
      "stem": "Em um sólido na forma de um prisma reto de base retangular, a medida da altura é o triplo da medida da maior aresta da base, e a medida da menor aresta da base é 10 cm, conforme mostra a figura, onde as medidas indicadas estão em centímetros. Sabendo que o volume desse sólido é 6.750 cm³, o perímetro de sua base é igual a",
      "options": [
        "30 cm.",
        "50 cm.",
        "70 cm.",
        "90 cm.",
        "110 cm."
      ],
      "answer": 1,
      "optionComments": [
        "30 é duas vezes a maior aresta.",
        "50 é o perímetro.",
        "70 não corresponde às arestas.",
        "90 confunde altura com base.",
        "110 não é o perímetro."
      ],
      "explanation": "Se x é a maior aresta da base, altura=3x. Volume=10×x×3x=6750, x²=225, x=15 cm (positivo). Perímetro=2(10+15)=50 cm.",
      "concept": "Volume de prisma = área da base × altura.",
      "trap": "Usar a altura no perímetro.",
      "examTip": "A raiz negativa não é medida válida.",
      "newExample": "Base 4×6 e altura 18: volume 432, perímetro 20.",
      "challenge": "Base 5×x, altura 2x, volume 1000: perímetro?",
      "desafioResposta": "30 cm.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 20,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "9, 10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada.",
        "arquivoImagem": "UNIFESP_pagina_09 (3).png"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada.",
      "imagemObrigatoria": true,
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-07/unifesp-q20-figura.png",
          "alt": "Prisma reto de base retangular, com arestas da base indicadas por x e 10 cm e altura indicada por 3x. Figura fora de escala.",
          "obrigatoria": true,
          "legenda": "Figura original da questão 20, página 9 da prova."
        }
      ]
    },
    "optionComments": [
      "Perímetro 30 implicaria 2(10+x)=30, isto é, x=5, menor que a aresta de 10. Além disso, o volume seria 30×25=750.",
      "Se x é a maior aresta, a altura é 3x. Então 10×x×3x=6.750, x²=225 e x=15. O perímetro é 2(10+15)=50 cm.",
      "Perímetro 70 implica x=25, pois 2(10+x)=70. O volume resultante seria 30×25²=18.750 cm³, muito maior que 6.750.",
      "Perímetro 90 exigiria x=35. Com altura 105 cm, o volume seria 10×35×105=36.750 cm³, incompatível com o dado.",
      "Perímetro 110 implicaria x=45 e altura 135. O volume seria 60.750 cm³, nove vezes o volume de 6.750 informado."
    ]
  },
  "Q-REAL-MAT-L07-0010": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0010",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Recuperar total de orçamento",
      "stem": "O orçamento de um projeto de extensão foi liberado em três parcelas. A primeira parcela correspondeu a 40% do valor total. A segunda parcela correspondeu à terça parte do valor restante (após o recebimento da primeira). Se a terceira parcela foi de R$ 12.000,00, qual era o valor total do orçamento aprovado?",
      "options": [
        "R$ 24.000,00.",
        "R$ 30.000,00.",
        "R$ 36.000,00.",
        "R$ 42.000,00.",
        "R$ 48.000,00."
      ],
      "answer": 1,
      "optionComments": [
        "24000 teria terceira 9600.",
        "30000 tem terceira 12000.",
        "36000 teria terceira 14400.",
        "42000 teria terceira 16800.",
        "48000 teria terceira 19200."
      ],
      "explanation": "Após 40%, restam 60%; a segunda parcela é 20% do total, e a terceira 40%. Logo total=12000/0,4=30000.",
      "concept": "Frações do restante devem usar o saldo como base.",
      "trap": "Aplicar um terço ao total.",
      "examTip": "Represente o orçamento por 100%.",
      "newExample": "50% e metade do saldo deixam 25%.",
      "challenge": "Após 25%, gasta-se 1/3 do saldo; sobra 600. Total?",
      "desafioResposta": "1200.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 23,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "9",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "Se o orçamento fosse R$ 24.000, a terceira parcela de 40% seria R$ 9.600. O valor informado para ela é R$ 12.000.",
      "Após a primeira parcela de 40%, restam 60%. A segunda é 1/3 de 60%=20%; a terceira é 40%. Logo 12.000÷0,40=30.000 reais.",
      "R$ 36.000 resultariam em terceira parcela de 14.400, pois 40% permanecem após as duas primeiras. Isso excede os R$ 12.000 informados.",
      "Com total de R$ 42.000, a primeira e terceira parcelas teriam R$ 16.800 cada. O terceiro pagamento foi de R$ 12.000.",
      "Se o total fosse R$ 48.000, a última parcela corresponderia a 48.000×0,40=19.200 reais. O valor restante dado é de apenas R$ 12.000."
    ]
  },
  "Q-REAL-MAT-L07-0011": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0011",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Probabilidade de mesma cor sem reposição",
      "stem": "Em uma caixa no almoxarifado, há 12 cartuchos de tinta: 8 pretos e 4 coloridos. Um assistente retira dois cartuchos da caixa, sucessivamente e sem reposição. Considerando os dados do problema, a probabilidade de que ambos os cartuchos retirados tenham a mesma cor é um número",
      "options": [
        "entre 50% e 60%.",
        "entre 40% e 50%.",
        "entre 30% e 40%.",
        "entre 20% e 30%.",
        "entre 10% e 20%."
      ],
      "answer": 0,
      "optionComments": [
        "51,52% pertence ao intervalo.",
        "Intervalo abaixo de 51,52%.",
        "Intervalo abaixo de 51,52%.",
        "Intervalo abaixo de 51,52%.",
        "Intervalo abaixo de 51,52%."
      ],
      "explanation": "P=8/12×7/11+4/12×3/11=68/132=17/33≈51,52%. São eventos disjuntos (dois pretos ou dois coloridos).",
      "concept": "Some probabilidades de casos mutuamente exclusivos.",
      "trap": "Contar somente dois pretos.",
      "examTip": "Diminua o denominador após primeira retirada.",
      "newExample": "De 3 vermelhos e 2 azuis, duas iguais: (3+1)/10=40%.",
      "challenge": "De 4 vermelhos e 2 azuis, duas iguais sem reposição?",
      "desafioResposta": "7/15.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 24,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "9",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "As duas possibilidades disjuntas são preto-preto e colorido-colorido. P=(8/12)(7/11)+(4/12)(3/11)=68/132=17/33≈51,52%, entre 50% e 60%.",
      "O complemento, tirar cores diferentes, é 16/33≈48,48%, que pertence a este intervalo. A pergunta pede mesma cor, não cores diferentes.",
      "Apenas retirar dois pretos tem probabilidade 56/132≈42,42%, já superior ao intervalo. Somar os dois coloridos eleva o total a 51,52%.",
      "Este intervalo é insuficiente mesmo para a retirada de dois cartuchos pretos, que tem probabilidade 8/12×7/11≈42,42%.",
      "Dois coloridos têm probabilidade 12/132≈9,09%, mas não são a única possibilidade de mesma cor. Acrescentar dois pretos fornece 51,52%."
    ]
  },
  "Q-REAL-MAT-L07-0013": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0013",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Combinações com um integrante obrigatório",
      "stem": "Para formar uma equipe de brigada de incêndio, dispõe-se de 6 homens e 5 mulheres. Sabe-se que a equipe deve ter exatamente 4 pessoas, sendo obrigatoriamente 2 homens e 2 mulheres. Além disso, um dos homens, Sr. João, é especialista e deve fazer parte da equipe. Nesse caso, o número de equipes distintas que podem ser formadas é",
      "options": [
        "40.",
        "50.",
        "60.",
        "100.",
        "120."
      ],
      "answer": 1,
      "optionComments": [
        "40 não corresponde ao produto.",
        "50 conta equipes sem ordenar pessoas.",
        "60 não corresponde ao produto.",
        "100 conta a ordem das duas mulheres.",
        "120 não respeita a composição."
      ],
      "explanation": "João já ocupa uma vaga masculina. Escolha 1 dos outros 5 homens e 2 de 5 mulheres: 5×C(5,2)=5×10=50.",
      "concept": "Em combinações, a ordem não importa.",
      "trap": "Escolher dois homens livremente, ignorando João.",
      "examTip": "Fixe as vagas obrigatórias primeiro.",
      "newExample": "Fixe Ana, escolha 2 entre outros 4: 6 grupos.",
      "challenge": "Fixe um homem; 3 outros homens e 4 mulheres; equipe 2 homens e 2 mulheres. Quantas?",
      "desafioResposta": "18.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 26,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "9",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "40 equipes corresponderiam a quatro escolhas de homem adicional para cada uma das dez duplas femininas. Há cinco homens elegíveis além de João, não quatro.",
      "João ocupa uma vaga masculina. Escolha um entre os cinco homens restantes e duas entre cinco mulheres, sem ordem: 5×C(5,2)=5×10=50.",
      "60 equipes surgiriam de seis opções masculinas multiplicadas por dez duplas femininas. João já foi escolhido e não pode ocupar a segunda vaga novamente.",
      "100 contaria as duas mulheres em ordem, usando 5×5×4. Trocar a ordem das mesmas mulheres não forma nova equipe; divide-se por dois.",
      "120 não respeita a combinação exigida. Fixar João deixa cinco escolhas masculinas e C(5,2)=10 duplas femininas, totalizando somente cinquenta equipes."
    ]
  },
  "Q-REAL-MAT-L07-0014": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0014",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Sistema de veículos e rodas",
      "stem": "No estacionamento da reitoria, há apenas motos (2 rodas) e carros oficiais (4 rodas). Ao todo, contam-se 35 veículos e 110 rodas. Se 5 carros saírem do estacionamento para uma missão, quantos carros restarão?",
      "options": [
        "30.",
        "25.",
        "20.",
        "15.",
        "10."
      ],
      "answer": 3,
      "optionComments": [
        "30 ignora a quantidade de rodas.",
        "25 não é o saldo.",
        "20 é a quantidade inicial de carros.",
        "15=20−5.",
        "10 não satisfaz o saldo."
      ],
      "explanation": "m+c=35; 2m+4c=110. Subtraindo duas vezes a primeira: 2c=40, c=20. Após saída de cinco, restam 15 carros.",
      "concept": "Elimine uma incógnita comparando equações.",
      "trap": "Parar no número inicial de carros.",
      "examTip": "Divida a equação de rodas por 2.",
      "newExample": "10 veículos, 28 rodas: 4 carros.",
      "challenge": "12 veículos, 36 rodas; 2 carros saem. Quantos carros restam?",
      "desafioResposta": "4.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 27,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      }
    },
    "optionComments": [
      "Trinta é o total de veículos restantes após cinco carros saírem, 35−5. A pergunta solicita apenas os carros, não motos e carros juntos.",
      "Vinte e cinco carros restantes implicariam trinta carros antes da saída e cinco motos. Isso totalizaria 30×4+5×2=130 rodas, não 110.",
      "Vinte é o número de carros antes da saída, obtido por (110−2×35)/2=20. É preciso descontar os cinco que saíram.",
      "Se c+m=35 e 4c+2m=110, subtrair 2(c+m) dá 2c=40. Havia vinte carros e, após a saída de cinco, restam quinze.",
      "Dez carros restantes implicariam quinze carros inicialmente. Com vinte motos, haveria 15×4+20×2=100 rodas, não 110."
    ]
  },
  "Q-REAL-MAT-L07-0015": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0015",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Capitalização composta seguida de simples",
      "stem": "Um capital de R$ 2.000,00 foi aplicado a juros compostos de 10% ao mês. Após 2 meses, o montante resgatado foi inteiramente reinvestido em outra aplicação, a juros simples de 2% ao mês, por mais 5 meses. Qual é o percentual, sobre o capital inicial, a que correspondem os juros obtidos em todo o período?",
      "options": [
        "Entre 31% e 32%.",
        "Entre 32% e 33%.",
        "Entre 33% e 34%.",
        "Entre 34% e 35%.",
        "Entre 35% e 36%."
      ],
      "answer": 2,
      "optionComments": [
        "31–32% não contém 33,1%.",
        "32–33% não contém 33,1%.",
        "33–34% contém 33,1%.",
        "34–35% não contém 33,1%.",
        "35–36% não contém 33,1%."
      ],
      "explanation": "Primeira etapa: 2000×1,1²=2420. Segunda: 2420×(1+0,02×5)=2662. Juros=662; percentual=662/2000×100=33,1%.",
      "concept": "Multiplique fatores de crescimento de regimes sucessivos.",
      "trap": "Somar as taxas sem considerar o reinvestimento.",
      "examTip": "Calcule cada montante separadamente.",
      "newExample": "1000 cresce 10%, depois 5% simples: 1155.",
      "challenge": "1000 cresce 20% e depois 10% sobre saldo: juros totais em %?",
      "desafioResposta": "32%.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 28,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      }
    },
    "optionComments": [
      "Somar 21% da primeira aplicação a 10% da segunda daria 31%, mas a segunda incide sobre R$ 2.420, não sobre o capital inicial.",
      "O resultado não está entre 32% e 33%: o montante é 2.420×1,10=2.662, produzindo juros de R$ 662, ou 33,1%.",
      "Após dois meses compostos, 2.000×1,1²=2.420. Após cinco meses simples, 2.420×1,10=2.662. Os juros de 662 correspondem a 33,1%.",
      "A faixa começa em 34%, o que exigiria pelo menos R$ 680 em juros. Os fatores sucessivos 1,21×1,10=1,331 produzem R$ 662.",
      "35% a 36% implicariam juros entre R$ 700 e R$ 720. A segunda aplicação usa juros simples de 10% sobre R$ 2.420, não capitalização mensal."
    ]
  },
  "Q-REAL-MAT-L07-0016": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0016",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Escala de mapa em metros",
      "stem": "No mapa do campus da UNIRIO, a distância entre o prédio da Reitoria e a Biblioteca Central é igual a 8 cm (0,08 m). Sabendo que a escala do mapa é de 1:2.500, qual é a distância real, em metros, entre esses dois prédios?",
      "options": [
        "20.000 m.",
        "20 m.",
        "2.000 m.",
        "2 m.",
        "200 m."
      ],
      "answer": 4,
      "optionComments": [
        "20000 está em centímetros.",
        "20 erra por fator 10.",
        "2000 erra por fator 10.",
        "2 erra por fator 100.",
        "200 m corresponde à escala."
      ],
      "explanation": "8 cm=0,08 m; distância real=0,08×2500=200 m.",
      "concept": "Escala 1:2500 indica que a medida real é 2500 vezes a do mapa.",
      "trap": "Misturar centímetros e metros.",
      "examTip": "Converta primeiro para a unidade pedida.",
      "newExample": "4 cm em escala 1:1000 equivalem a 40 m.",
      "challenge": "6 cm em escala 1:5000 equivalem a quantos metros?",
      "desafioResposta": "300 m.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 30,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "8×2.500=20.000, mas a unidade ainda é centímetro. Convertendo 20.000 cm para metros por divisão por 100, resultam 200 m.",
      "Vinte metros equivaleriam a 2.000 cm reais, representados por 0,8 cm no mapa. O segmento mede 8 cm, dez vezes mais.",
      "2.000 metros correspondem a 200.000 cm, que na escala 1:2.500 seriam 80 cm no mapa, não os 8 cm fornecidos.",
      "Dois metros correspondem a apenas 200 cm, representados por 0,08 cm no mapa. O fator de escala deve multiplicar a medida, não ser omitido.",
      "A escala indica que cada unidade no mapa corresponde a 2.500 da mesma unidade na realidade. Logo 0,08×2.500=200 metros."
    ]
  },
  "Q-REAL-MAT-L07-0017": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0017",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Área retangular e equação quadrática",
      "stem": "Um terreno retangular possui área de 54m². Sabe-se que o comprimento desse terreno é 3m maior que a largura. Se representarmos a largura por x, então o comprimento será x + 3 e o cálculo da área será representado por x(x + 3) = 54. Sendo assim, qual o valor da largura do terreno?",
      "options": [
        "4m;",
        "5m;",
        "6m;",
        "9m."
      ],
      "answer": 2,
      "optionComments": [
        "4×7=28.",
        "5×8=40.",
        "6×9=54.",
        "9×12=108."
      ],
      "explanation": "x(x+3)=54 implica x²+3x−54=(x−6)(x+9)=0; raízes 6 e −9. Largura positiva=6 m.",
      "concept": "Medidas físicas exigem raiz positiva.",
      "trap": "Confundir comprimento 9 com largura.",
      "examTip": "Teste o produto de largura e comprimento.",
      "newExample": "Área 40, comprimento x+3: largura 5.",
      "challenge": "Área 70, comprimento x+3: largura?",
      "desafioResposta": "7 m.",
      "banca": "Prefeitura Municipal de Bombinhas/SC",
      "orgao": "Prefeitura Municipal de Bombinhas/SC",
      "ano": 2026,
      "prova": "Não informado",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 11,
      "fonte": {
        "arquivo": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-prova.pdf",
        "arquivoTranscricao": "Lote10_BOMBINHAS_questoes.txt",
        "pagina": "3",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "definitivo (gabarito oficial pós-recursos)",
        "arquivoGabarito": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-gabarito.pdf (anexo)",
        "urlConferencia": "https://bombinhas.sc.gov.br/uploads/sites/369/2025/12/Gabarito-Oficial-P.S-011-2025-Agente-Administrativo.pdf",
        "conferencia": "Gabarito oficial pós-recursos da Prefeitura, edital 011/2025, cargo Agente Administrativo, 02/03/2026, conferido."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      }
    },
    "optionComments": [
      "Se x=4 m, o comprimento seria 7 m e a área 4×7=28 m². O valor está abaixo dos 54 m² dados.",
      "Com largura de 5 m, o comprimento seria 8 m. A área de 40 m² não satisfaz a equação x(x+3)=54.",
      "A equação x²+3x−54=0 fatoriza em (x−6)(x+9)=0. Descartando a raiz negativa, a largura é 6 m e o comprimento 9 m.",
      "Nove metros é o comprimento, não a largura. Se a largura fosse nove, o comprimento seria doze e a área 108 m²."
    ]
  },
  "Q-REAL-MAT-L07-0018": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0018",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Acréscimo e desconto sucessivo",
      "stem": "Uma loja de roupas colocou uma jaqueta em promoção. Primeiro, o preço original da jaqueta sofreu um acréscimo de 25% devido à alta procura. Alguns dias depois, para estimular as vendas, a loja aplicou um desconto de 20% sobre o novo preço aumentado. Sabendo que o preço original da jaqueta era R$160,00, qual passou a ser o preço final após o acréscimo e o desconto sucessivo?",
      "options": [
        "R$160,00",
        "R$168,00",
        "R$172,00",
        "R$180,00"
      ],
      "answer": 0,
      "optionComments": [
        "160 é o preço final.",
        "168 soma percentuais sobre a mesma base.",
        "172 não resulta dos fatores.",
        "180 não resulta dos fatores."
      ],
      "explanation": "160×1,25=200; 200×0,8=160. A variação líquida é zero.",
      "concept": "Aumentos e descontos sucessivos multiplicam fatores.",
      "trap": "Somar 25% e −20%.",
      "examTip": "Use 1,25×0,8=1.",
      "newExample": "100 com +20% e −10% vira 108.",
      "challenge": "200 com +50% e −20%: preço final?",
      "desafioResposta": "240.",
      "banca": "Prefeitura Municipal de Bombinhas/SC",
      "orgao": "Prefeitura Municipal de Bombinhas/SC",
      "ano": 2026,
      "prova": "Não informado",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 12,
      "fonte": {
        "arquivo": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-prova.pdf",
        "arquivoTranscricao": "Lote10_BOMBINHAS_questoes.txt",
        "pagina": "3",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo (gabarito oficial pós-recursos)",
        "arquivoGabarito": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-gabarito.pdf (anexo)",
        "urlConferencia": "https://bombinhas.sc.gov.br/uploads/sites/369/2025/12/Gabarito-Oficial-P.S-011-2025-Agente-Administrativo.pdf",
        "conferencia": "Gabarito oficial pós-recursos da Prefeitura, edital 011/2025, cargo Agente Administrativo, 02/03/2026, conferido."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "O aumento leva 160×1,25=200 reais. O desconto de 20% sobre 200 retira 40 reais, retornando a 160; os fatores 1,25×0,80=1.",
      "R$ 168 surgiriam ao somar 25%−20%=5% e aplicar ao preço original. O desconto incide na nova base de R$ 200, não na antiga.",
      "R$ 172 corresponderiam a desconto de apenas R$ 28 sobre 200, ou 14%. O desconto informado é de 20%, equivalente a R$ 40.",
      "R$ 180 implicariam descontar R$ 20 sobre o preço aumentado, isto é, 10%. A taxa aplicada é o dobro dessa, deixando R$ 160."
    ]
  },
  "Q-REAL-MAT-L07-0019": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0019",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Fração complementar de preferências",
      "stem": "Em uma pesquisa escolar, 3/8 dos alunos preferem esportes, 1/4 prefere música e o restante prefere outras atividades. Sabe-se que a escola tem 480 alunos. Qual é o número de alunos que preferem outras atividades?",
      "options": [
        "180;",
        "210;",
        "240;",
        "260."
      ],
      "answer": 0,
      "optionComments": [
        "180 é o restante.",
        "210 não é 3/8 de 480.",
        "240 é a metade.",
        "260 não é 3/8 de 480."
      ],
      "explanation": "3/8+1/4=5/8. Resta 3/8; 480×3/8=180.",
      "concept": "O complemento de uma fração é 1 menos a fração.",
      "trap": "Somar denominadores.",
      "examTip": "Use denominador 8.",
      "newExample": "De 80, 1/4+1/2 são 60; restam 20.",
      "challenge": "De 120, 1/3 e 1/4 preferem A e B; restantes?",
      "desafioResposta": "50.",
      "banca": "Prefeitura Municipal de Bombinhas/SC",
      "orgao": "Prefeitura Municipal de Bombinhas/SC",
      "ano": 2026,
      "prova": "Não informado",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 13,
      "fonte": {
        "arquivo": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-prova.pdf",
        "arquivoTranscricao": "Lote10_BOMBINHAS_questoes.txt",
        "pagina": "4",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo (gabarito oficial pós-recursos)",
        "arquivoGabarito": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-gabarito.pdf (anexo)",
        "urlConferencia": "https://bombinhas.sc.gov.br/uploads/sites/369/2025/12/Gabarito-Oficial-P.S-011-2025-Agente-Administrativo.pdf",
        "conferencia": "Gabarito oficial pós-recursos da Prefeitura, edital 011/2025, cargo Agente Administrativo, 02/03/2026, conferido."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "Esportes e música somam 3/8+2/8=5/8. Restam 3/8 dos 480 alunos: 480×3/8=180 alunos.",
      "210 corresponderiam a 7/16 de 480. A parcela que resta é 1−5/8=3/8, equivalente a 6/16, não 7/16.",
      "240 é metade do total de alunos. Como 5/8 já preferem esportes ou música, a parcela restante é menor que metade, exatamente 3/8.",
      "260 excede metade dos 480 alunos. A soma das preferências informadas é 5/8, deixando somente 180 para as outras atividades."
    ]
  },
  "Q-REAL-MAT-L07-0020": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0020",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Pontuação com operações combinadas",
      "stem": "Em uma competição de matemática, cada participante começa com zero pontos; recebe 12 pontos por resposta correta; é descontado 7 pontos por resposta errada; é descontado 3 pontos por questão não respondida; recebe um bônus de 10 pontos se acertar 5 questões seguidas. Durante a prova, Antônio teve o seguinte desempenho: acertou 7 questões, sendo 5 delas seguidas, errou 4 questões e deixou 3 em branco. Qual foi a pontuação final de Antônio?",
      "options": [
        "53;",
        "55;",
        "57;",
        "59."
      ],
      "answer": 2,
      "optionComments": [
        "53 não corresponde ao saldo.",
        "55 não corresponde ao saldo.",
        "57 é a pontuação final.",
        "59 não corresponde ao saldo."
      ],
      "explanation": "7×12−4×7−3×3+10=84−28−9+10=57.",
      "concept": "Use multiplicação para cada tipo de evento e some valores com sinal.",
      "trap": "Esquecer o bônus ou os descontos.",
      "examTip": "Registre ganho e perda separadamente.",
      "newExample": "3 acertos de 5 e 2 erros de −2: 11.",
      "challenge": "4 acertos de 8, 2 erros de −3 e bônus 5: total?",
      "desafioResposta": "31.",
      "banca": "Prefeitura Municipal de Bombinhas/SC",
      "orgao": "Prefeitura Municipal de Bombinhas/SC",
      "ano": 2026,
      "prova": "Não informado",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 14,
      "fonte": {
        "arquivo": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-prova.pdf",
        "arquivoTranscricao": "Lote10_BOMBINHAS_questoes.txt",
        "pagina": "4",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "definitivo (gabarito oficial pós-recursos)",
        "arquivoGabarito": "prefeitura-de-bombinhas-sc-2026-prefeitura-de-bombinhas-sc-agente-administrativo-gabarito.pdf (anexo)",
        "urlConferencia": "https://bombinhas.sc.gov.br/uploads/sites/369/2025/12/Gabarito-Oficial-P.S-011-2025-Agente-Administrativo.pdf",
        "conferencia": "Gabarito oficial pós-recursos da Prefeitura, edital 011/2025, cargo Agente Administrativo, 02/03/2026, conferido."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      }
    },
    "optionComments": [
      "53 pontos implicariam descontar ou perder quatro pontos além do cálculo correto. Os acertos somam 84, erros retiram 28, brancos retiram nove e o bônus acrescenta dez.",
      "55 fica dois pontos abaixo do resultado. Os descontos previstos são 4×7=28 e 3×3=9, não valores diferentes por erro ou questão em branco.",
      "Sete acertos rendem 84 pontos, quatro erros retiram 28, três brancos retiram nove e a sequência de cinco acertos rende dez. Total=84−28−9+10=57.",
      "59 supera em dois pontos a soma correta. Após descontos, o saldo é 84−28−9=47; com o bônus de dez, chega a 57."
    ]
  },
  "Q-REAL-MAT-L07-0021": {
    "expected": {
      "id": "Q-REAL-MAT-L07-0021",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Perímetro de polígono com recorte retangular",
      "stem": "Em um terreno retangular ABCD, com 40 m de comprimento, foi construída uma oficina CDEFGH, com GH = 8 m e HC = 5 m, conforme mostra a figura, onde as medidas indicadas estão em metros. Sabendo que os lados AB e DE têm a mesma medida e que a área do terreno ABCD é 600 m², o perímetro da oficina é",
      "options": [
        "60 m.",
        "55 m.",
        "50 m.",
        "45 m.",
        "40 m."
      ],
      "answer": 0,
      "optionComments": [
        "60 m é a soma dos seis segmentos do contorno.",
        "55 m omite 5 m do contorno, a medida de HC.",
        "50 m omite 10 m do contorno, a medida de FG.",
        "45 m omite um segmento de 15 m.",
        "40 m é o comprimento do terreno, não o perímetro da oficina."
      ],
      "explanation": "Como a área do terreno é 600 m² e BC = 40 m, AB = 600/40 = 15 m. Logo DE = DC = 15 m. Pela geometria da figura, FG = DE − HC = 15 − 5 = 10 m e EF = DC − GH = 15 − 8 = 7 m. O contorno C–D–E–F–G–H–C soma 15 + 15 + 7 + 10 + 8 + 5 = 60 m. Alternativamente, o recorte no canto substitui dois segmentos por outros de igual comprimento total; o perímetro permanece o do quadrado de lado 15 m.",
      "concept": "Em um polígono ortogonal com recorte retangular em um canto, os segmentos horizontais e verticais retirados são substituídos por segmentos internos de mesma extensão total.",
      "trap": "Medir a figura fora de escala ou confundir a área do terreno com o perímetro da oficina.",
      "examTip": "Calcule as medidas faltantes com os dados do enunciado e percorra o contorno vértice a vértice, sem medir o desenho.",
      "newExample": "Um retângulo de 12 m por 8 m tem um retângulo de 3 m por 2 m retirado de um canto. O contorno permanece 2(12+8)=40 m.",
      "challenge": "Um quadrado de lado 10 m tem um retângulo de 4 m por 3 m retirado de um canto. Qual o perímetro restante?",
      "desafioResposta": "40 m: os dois trechos retirados são substituídos por trechos de 4 m e 3 m.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 19,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "9",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada.",
        "arquivoImagem": "UNIFESP_pagina_09 (2).png"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada.",
      "imagemObrigatoria": true,
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-07/unifesp-q19-figura.png",
          "alt": "Terreno retangular ABCD: BC mede 40 m, AB e ED são indicados por x. A oficina CDEFGH, em formato de L no canto direito, tem GH = 8 m e HC = 5 m. Ângulos de E, F, G e H são retos. Figura fora de escala.",
          "obrigatoria": true,
          "legenda": "Figura original da questão 19, página 9 da prova."
        }
      ]
    },
    "optionComments": [
      "A largura do terreno é 600÷40=15 m. Assim CD=DE=15, EF=15−8=7 e FG=15−5=10. O contorno soma 15+15+7+10+8+5=60 m.",
      "55 m resultariam ao omitir HC=5 m do contorno de 60 m. O segmento HC fecha a figura e deve ser contado.",
      "50 m corresponderiam a omitir FG=10 m da soma. Esse trecho faz parte do perímetro da oficina em L e não pode ser descartado.",
      "45 m deixariam de contar o equivalente a um lado inteiro de 15 m. O recorte substitui segmentos de igual comprimento total, preservando o perímetro de 60 m.",
      "40 m é o comprimento do terreno, não o perímetro da oficina. O contorno fechado inclui seis segmentos cujas medidas somadas são 60 m."
    ]
  }
};
