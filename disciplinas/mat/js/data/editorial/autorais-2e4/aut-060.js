// AUT-060: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-11-001-08",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-001",
      "topic": "Valor presente e valor futuro",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Usando taxa composta de 10% por período, compare X=R$ 1.000 hoje, Y=R$ 1.210 no fim do segundo período e Z=R$ 1.320 no fim do terceiro. I. X e Y são equivalentes. II. Z tem VP menor que X. III. Y tem VF, no fim do terceiro período, de R$ 1.331. Quais são corretas?",
      "options": [
        "I e II, apenas",
        "I, II e III",
        "I e III, apenas",
        "II e III, apenas"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Y×1,1=1.331 no terceiro período.",
        "Correta: I: 1.000×1,1²=1.210. II: X e Y equivalem a 1.331 no terceiro período, mais que Z. III: 1.210×1,1=1.331.",
        "Incorreta: 1.320/1,331 é menor que 1.000.",
        "Incorreta: 1.210/1,21=1.000 confirma I."
      ],
      "explanation": "I: 1.000×1,1²=1.210. II: X e Y equivalem a 1.331 no terceiro período, mais que Z. III: 1.210×1,1=1.331.",
      "concept": "A comparação pode ser feita em qualquer data focal comum.",
      "trap": "Comparar valores nominais de prazos distintos.",
      "examTip": "Escolha a data que reduz o número de cálculos.",
      "newExample": "A 10%, 500 hoje e 605 no período 2 equivalem a 665,50 no período 3.",
      "challenge": "R$ 800 hoje ou R$ 966 no período 2 a 10%: maior VP?",
      "desafioResposta": "R$ 800 hoje, pois 800×1,21=968.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-001-08",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, pois 1000×1,1²=1210 e 1320 é menor que 1000×1,1³=1331 na mesma data. III também é verdadeira, pois 1210×1,1=1331.",
      "Correta. I, II e III são verdadeiras: X e Y equivalem no segundo período, Z fica abaixo de 1331 no terceiro, e Y capitalizado mais um período vale 1331.",
      "Incorreta. I e III são verdadeiras, mas II também: o VP de Z é 1320/1,331, inferior a 1000, porque o numerador é menor que 1331.",
      "Incorreta. II e III são verdadeiras, mas I também: o fator de dois períodos é 1,21 e transforma 1000 exatamente em 1210."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-002-03",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-002",
      "topic": "Fluxo de caixa: entradas, saídas e saldos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma conta inicia com R$ 1.000; registra entrada de R$ 350 e pagamentos de R$ 120 e R$ 280 no mesmo período. Qual é o saldo final?",
      "options": [
        "R$ 1.050,00",
        "R$ 1.750,00",
        "R$ 950,00",
        "R$ 50,00"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Inverte o sinal do fluxo líquido negativo.",
        "Incorreta: Soma os pagamentos como entradas.",
        "Correta: Fluxo líquido=350−120−280=−50. Saldo final=1.000−50=R$ 950.",
        "Incorreta: É o módulo do fluxo líquido; esquece os R$ 1.000 iniciais."
      ],
      "explanation": "Fluxo líquido=350−120−280=−50. Saldo final=1.000−50=R$ 950. A regra utilizada é: Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
      "trap": "Monte entradas e saídas com sinais antes de somar ao saldo inicial.",
      "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
      "newExample": "Entraram R$ 1.200 e saíram R$ 900 no mês; o fluxo líquido foi positivo em R$ 300.",
      "challenge": "Se o fluxo líquido de R$ 300 for seguido de saída de R$ 180, qual o novo fluxo acumulado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-002-03",
    "optionComments": [
      "Incorreta. 1050 corresponderia a acrescentar 50 ao saldo, mas as saídas somam 400 e superam a entrada de 350 em 50.",
      "Incorreta. 1750 não decorre do fluxo assinado: pagamentos de 120 e 280 devem ser subtraídos, não acrescentados ao saldo.",
      "Correta. O fluxo líquido é 350−120−280=−50; somado ao saldo inicial de 1000, resulta em 950 reais.",
      "Incorreta. 50 é o módulo do déficit do período, não o saldo final. É necessário descontar esse déficit dos 1000 iniciais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-002-04",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-002",
      "topic": "Fluxo de caixa: entradas, saídas e saldos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um caixa municipal inicia a semana com R$ 1.800, recebe R$ 1.200, paga R$ 650 e depois R$ 470. Quanto restará ao final da semana, sem outros lançamentos?",
      "options": [
        "R$ 80,00",
        "R$ 1.280,00",
        "R$ 2.920,00",
        "R$ 1.880,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: É apenas a movimentação líquida semanal, não o saldo acumulado.",
        "Incorreta: Subtrai indevidamente uma parte da entrada do período.",
        "Incorreta: Soma os pagamentos em vez de reduzi-los.",
        "Correta: O fluxo da semana é 1.200−650−470=+R$ 80. Somando o saldo inicial, 1.800+80=R$ 1.880."
      ],
      "explanation": "O fluxo da semana é 1.200−650−470=+R$ 80. Somando o saldo inicial, 1.800+80=R$ 1.880.",
      "concept": "Fluxo líquido=entradas−saídas; saldo final=saldo inicial+fluxo líquido. Entradas são positivas e saídas negativas.",
      "trap": "Inclua o saldo inicial apenas uma vez na apuração final.",
      "examTip": "Nunca confunda a variação do período com o saldo acumulado. Mantenha os sinais das movimentações.",
      "newExample": "Um pagamento de R$ 180 e outro de R$ 120 representam juntos R$ 300 de saída, não duas entradas.",
      "challenge": "Se o saldo inicial for R$ 500 e saírem R$ 180 e R$ 120, qual será o saldo final sem novas receitas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-002-04",
    "optionComments": [
      "Incorreta. 80 é o fluxo líquido da semana, obtido por 1200−650−470; falta acrescentar o saldo inicial de 1800.",
      "Incorreta. 1280 não corresponde à sequência de lançamentos: após receber há 3000, após pagar 650 há 2350, e após pagar 470 há 1880.",
      "Incorreta. 2920 não resulta dos pagamentos informados, que totalizam 1120; partindo de 3000 após a entrada, restam 1880.",
      "Correta. Somando entrada ao saldo inicial e subtraindo as duas saídas, 1800+1200−650−470=1880 reais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-002-06",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-002",
      "topic": "Fluxo de caixa: entradas, saídas e saldos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma planilha hipotética apresenta saldo inicial de R$ 1.400. Dia 1: saída de 900; dia 2: entrada de 350; dia 3: saída de 1.100; dia 4: entrada de 600. Qual é o menor aporte único no início que manteria todos os saldos diários não negativos?",
      "options": [
        "R$ 0",
        "R$ 600",
        "R$ 1.100",
        "R$ 250"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O saldo final é positivo, mas existe insuficiência intermediária.",
        "Incorreta: Confunde a última entrada com a cobertura mínima.",
        "Incorreta: Considera a maior saída isoladamente, sem saldo prévio.",
        "Correta: Saldos sem aporte: 500, 850, −250, 350. O menor é −250, logo basta elevar todos em 250."
      ],
      "explanation": "Saldos sem aporte: 500, 850, −250, 350. O menor é −250, logo basta elevar todos em 250.",
      "concept": "O mínimo saldo acumulado determina a necessidade de cobertura.",
      "trap": "Analisar apenas o saldo de encerramento.",
      "examTip": "Faça o saldo acumulado em ordem cronológica.",
      "newExample": "Saldo 100, saídas 150 e entrada 80: aporte mínimo 50.",
      "challenge": "Saldo 200, movimentos −300,+50,−100: aporte mínimo?",
      "desafioResposta": "150, pois os saldos são −100,−50,−150.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-002-06",
    "optionComments": [
      "Incorreta. Sem aporte, o terceiro saldo diário chega a −250, violando a condição de manter todos os saldos não negativos.",
      "Incorreta. 600 é suficiente, mas não mínimo: o maior déficit acumulado é 250 e um aporte desse valor já torna o terceiro saldo igual a zero.",
      "Incorreta. 1100 é a saída isolada do terceiro dia, não o déficit acumulado; há 850 disponíveis antes dela, faltando apenas 250.",
      "Correta. Os saldos sem aporte são 500, 850, −250 e 350; elevar todos em 250 elimina o menor saldo negativo com o menor aporte possível."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-002-07",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-002",
      "topic": "Fluxo de caixa: entradas, saídas e saldos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Considere saldo inicial R$ 900 e movimentos: +500, −240, −660, +180. Associe 1. saldo após 2º movimento; 2. saldo após 3º; 3. fluxo líquido total; 4. saldo de encerramento. A. −220; B. 500; C. 680; D. 1.160.",
      "options": [
        "1–D; 2–C; 3–A; 4–B",
        "1–D; 2–B; 3–A; 4–C",
        "1–B; 2–D; 3–A; 4–C",
        "1–D; 2–B; 3–C; 4–A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O saldo após a terceira operação é 500; 680 é o final.",
        "Correta: Saldos: 1.400, 1.160, 500, 680. Fluxo total=500−240−660+180=−220.",
        "Incorreta: Troca saldos intermediários: 900+500−240=1.160.",
        "Incorreta: Confunde fluxo −220 com saldo final de 680."
      ],
      "explanation": "Saldos: 1.400, 1.160, 500, 680. Fluxo total=500−240−660+180=−220.",
      "concept": "O fluxo líquido exclui saldo inicial; o saldo acumulado inclui.",
      "trap": "Trocar momentos da sequência.",
      "examTip": "Separe colunas de movimento e saldo.",
      "newExample": "Saldo 400 com +80 e −50: fluxo +30, final 430.",
      "challenge": "Saldo 250, +120, −90, −40: fluxo e final?",
      "desafioResposta": "−10 e 240.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-002-07",
    "optionComments": [
      "Incorreta. O segundo saldo é 1160 e o fluxo −220, mas o terceiro saldo é 500 (B) e o encerramento 680 (C), invertidos na alternativa.",
      "Correta. A sequência de saldos é 1400, 1160, 500 e 680. O fluxo total é −220; as associações são D, B, A, C.",
      "Incorreta. Os saldos após o segundo e terceiro movimentos foram trocados: 1160 ocorre antes da saída de 660, que reduz o saldo a 500.",
      "Incorreta. Os dois primeiros vínculos estão corretos, mas fluxo líquido é −220 (A) e saldo de encerramento é 680 (C)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-002-08",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-002",
      "topic": "Fluxo de caixa: entradas, saídas e saldos",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Uma secretaria fictícia tem saldo inicial de R$ 1.000. Entradas de 800 previstas: apenas 500 entraram no mês. Saídas previstas de 600: apenas 450 foram pagas. Considere apenas movimentos efetivos. I. Fluxo líquido=50. II. Saldo final=1.200. III. A diferença entre saldo previsto e efetivo é 150.",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "V, F, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Efetivo: fluxo 500−450=50, saldo 1.050. Previsto: 1.000+800−600=1.200; diferença 150.",
        "Incorreta: O saldo efetivo é 1.050, não 1.200; diferença 150.",
        "Incorreta: 500−450=50 confirma I.",
        "Incorreta: Previsto 1.200 menos efetivo 1.050=150."
      ],
      "explanation": "Efetivo: fluxo 500−450=50, saldo 1.050. Previsto: 1.000+800−600=1.200; diferença 150.",
      "concept": "Fluxo previsto e realizado são medidas distintas.",
      "trap": "Incluir valores ainda não recebidos ou pagos no caixa.",
      "examTip": "Siga a base de cálculo solicitada.",
      "newExample": "Com previsão de +100 e realizado +60, diferença 40.",
      "challenge": "Saldo 500; previsão +300−150, realizado +200−100: diferença?",
      "desafioResposta": "650−600=50.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-002-08",
    "optionComments": [
      "Correta. I é verdadeira: 500−450=50; II é falsa porque o saldo efetivo é 1050; III é verdadeira, pois 1200−1050=150.",
      "Incorreta. I é verdadeira, mas II confunde a previsão de 1200 com o saldo efetivo de 1050; a diferença de 150 torna III verdadeira.",
      "Incorreta. II é falsa e III verdadeira, porém I também é verdadeira: o fluxo efetivo considera exclusivamente 500 recebidos e 450 pagos.",
      "Incorreta. I é verdadeira e II falsa, mas III também é verdadeira: o desvio entre o saldo previsto e o realizado é de 150 reais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-003-02",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "topic": "Comparação de pagamentos à vista e parcelados",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um item custa R$ 200 à vista ou duas parcelas: R$ 110 no fim do primeiro mês e R$ 121 no fim do segundo. A taxa composta de comparação é 10% ao mês. Qual o VP do parcelamento?",
      "options": [
        "R$ 210,00",
        "R$ 190,00",
        "R$ 200,00",
        "R$ 231,00"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Desconta incorretamente somente uma das parcelas.",
        "Incorreta: Desconta com taxa ou número de períodos incompatíveis.",
        "Correta: VP=110/1,10+121/1,10²=100+100=R$ 200, exatamente igual ao preço à vista na taxa informada.",
        "Incorreta: É a soma nominal futura, não o valor presente."
      ],
      "explanation": "VP=110/1,10+121/1,10²=100+100=R$ 200, exatamente igual ao preço à vista na taxa informada.",
      "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
      "trap": "A segunda parcela exige dois períodos de desconto.",
      "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
      "newExample": "À vista R$ 500 ou R$ 550 em um mês: a 10% no período, 550/1,1=R$ 500, equivalência financeira.",
      "challenge": "Com taxa de 10%, qual o valor presente de R$ 660 a pagar em um mês?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-003-02",
    "optionComments": [
      "Incorreta. 210 não corresponde à soma dos valores presentes: cada parcela descontada pelo prazo próprio resulta em exatamente 100.",
      "Incorreta. 190 subestima o valor equivalente; descontar 110 por 1,10 e 121 por 1,21 produz duas parcelas de 100.",
      "Correta. VP=110/1,10+121/1,21=100+100=200 reais, igual ao preço à vista na taxa indicada.",
      "Incorreta. 231 é a soma nominal de 110 e 121, sem descontar os fluxos futuros; não é o valor presente."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-003-04",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "topic": "Comparação de pagamentos à vista e parcelados",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma compra hipotética custa R$ 300 à vista ou duas parcelas de R$ 165, vencendo ao fim do primeiro e do segundo mês. A taxa de comparação é 10% ao mês, composta. Qual o VP aproximado do parcelamento?",
      "options": [
        "R$ 286,36",
        "R$ 330,00",
        "R$ 300,00",
        "R$ 272,73"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A primeira parcela tem VP=165/1,10=150; a segunda, 165/1,21≈136,36. A soma é aproximadamente R$ 286,36.",
        "Incorreta: Soma nominal das parcelas, ignorando as datas.",
        "Incorreta: Confunde o valor à vista com o VP calculado do parcelamento.",
        "Incorreta: Desconta indevidamente as duas parcelas por dois períodos."
      ],
      "explanation": "A primeira parcela tem VP=165/1,10=150; a segunda, 165/1,21≈136,36. A soma é aproximadamente R$ 286,36.",
      "concept": "Para prestações futuras P_k ao fim do período k, VP_total=entrada imediata+Σ[P_k/(1+i)^k] no regime composto.",
      "trap": "Parcelas iguais com vencimentos diferentes têm valores presentes diferentes.",
      "examTip": "Desconte parcela por parcela, usando o período correto. Valores pagos hoje entram diretamente no valor presente.",
      "newExample": "Três parcelas de R$ 100 sem juros nominais somam R$ 300, mas seu valor presente a taxa positiva será menor que R$ 300.",
      "challenge": "A uma taxa positiva, o valor presente de três pagamentos futuros de R$ 100 é maior ou menor que R$ 300?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-003-04",
    "optionComments": [
      "Correta. A primeira parcela vale hoje 165/1,10=150 e a segunda 165/1,21≈136,36; somadas, valem aproximadamente 286,36 reais.",
      "Incorreta. 330 é a soma nominal das duas prestações e ignora a taxa positiva e seus prazos distintos.",
      "Incorreta. 300 é o preço à vista, mas não o VP das parcelas, que descontadas individualmente somam cerca de 286,36.",
      "Incorreta. 272,73 corresponde a descontar ambas as parcelas por dois meses; a primeira vence em um mês e vale 150 hoje."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-003-05",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "topic": "Comparação de pagamentos à vista e parcelados",
      "type": "ce",
      "difficulty": "media",
      "stem": "À taxa composta positiva, dois planos de desembolso com a mesma soma nominal sempre têm o mesmo valor presente, independentemente das datas.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Desembolsos posteriores são descontados por mais períodos.",
        "Correta: A 10%, R$ 110 hoje têm VP de 110; R$ 110 em um período têm VP de 100."
      ],
      "explanation": "A 10%, R$ 110 hoje têm VP de 110; R$ 110 em um período têm VP de 100.",
      "concept": "A data focal altera a equivalência de valores.",
      "trap": "Confundir soma nominal e equivalência financeira.",
      "examTip": "Observe o vencimento de cada parcela.",
      "newExample": "R$ 121 em dois períodos a 10% têm VP 100.",
      "challenge": "VP de R$ 105 após um período a 5%?",
      "desafioResposta": "R$ 100.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-003-05",
    "optionComments": [
      "Incorreta. A igualdade de valores nominais não implica equivalência financeira: 110 hoje valem 110, mas 110 em um período descontados a 10% valem 100.",
      "Correta. A taxa positiva torna o valor presente dependente da data de cada pagamento; o mesmo total nominal em datas diferentes pode ter valores presentes distintos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-003-06",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "topic": "Comparação de pagamentos à vista e parcelados",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma licitação simulada compara A: R$ 2.100 à vista; B: R$ 900 agora e R$ 1.452 após dois meses; C: R$ 1.155 ao fim de cada um dos próximos dois meses. Taxa de comparação composta de 10% ao mês. Qual opção tem menor VP de desembolso?",
      "options": [
        "A, R$ 2.100",
        "B, R$ 2.100",
        "C, aproximadamente R$ 2.004,55",
        "C, R$ 2.310"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: B empata com A; C tem VP menor.",
        "Incorreta: B equivale a 900+1.200; C fica abaixo.",
        "Correta: A=2.100. B=900+1.452/1,21=2.100. C=1.155/1,1+1.155/1,21=1.050+954,545...=2.004,55.",
        "Incorreta: A soma nominal de C não é seu VP."
      ],
      "explanation": "A=2.100. B=900+1.452/1,21=2.100. C=1.155/1,1+1.155/1,21=1.050+954,545...=2.004,55.",
      "concept": "Comparar planos pelo valor equivalente na data comum.",
      "trap": "Ignorar entrada ou descontar parcelas como se fossem simultâneas.",
      "examTip": "Monte uma linha do tempo para cada plano.",
      "newExample": "À vista 500 versus 550 em um mês a 10%: equivalentes.",
      "challenge": "À vista 600 versus 330 no mês 1 e 363 no mês 2 a 10%: diferença de VP?",
      "desafioResposta": "Zero.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-003-06",
    "optionComments": [
      "Incorreta. A vale 2100 hoje, mas C custa 1155/1,10+1155/1,21≈2004,55 em valor presente, inferior a A.",
      "Incorreta. B vale 900+1452/1,21=2100, igual a A, mas superior ao valor presente de C.",
      "Correta. C tem VP=1050+954,545…≈2004,55, menor que os 2100 de A e B.",
      "Incorreta. C é o plano de menor VP, mas 2310 é seu total nominal, não o valor descontado solicitado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-003-07",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-003",
      "topic": "Comparação de pagamentos à vista e parcelados",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Em uma cotação hipotética, o preço à vista é R$ 1.500. O plano alternativo tem entrada de R$ 600 e parcela única ao fim de dois meses. Com taxa de comparação de 10% ao mês, qual a parcela que torna os planos equivalentes?",
      "options": [
        "R$ 990",
        "R$ 1.080",
        "R$ 1.815",
        "R$ 1.089"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Capitaliza a diferença de 900 por só um mês.",
        "Incorreta: Aplica juros simples de 20% à diferença.",
        "Incorreta: Capitaliza o preço integral sem deduzir a entrada.",
        "Correta: VP da parcela=1.500−600=900. VF=900×1,1²=1.089."
      ],
      "explanation": "VP da parcela=1.500−600=900. VF=900×1,1²=1.089.",
      "concept": "Equivalência permite encontrar um pagamento desconhecido.",
      "trap": "Capitalizar o montante já pago.",
      "examTip": "Subtraia primeiro valores na mesma data.",
      "newExample": "À vista 800, entrada 300, parcela após um período de 5%: 525.",
      "challenge": "À vista 1.000, entrada 400, parcela após dois períodos de 5%?",
      "desafioResposta": "R$ 661,50.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-003-07",
    "optionComments": [
      "Incorreta. 990 capitaliza os 900 restantes por apenas um mês a 10%; a parcela vence ao fim de dois meses.",
      "Incorreta. 1080 aplica juros simples de 20% aos 900, mas o regime composto exige o fator 1,21.",
      "Incorreta. 1815 capitaliza os 1500 integrais por dois meses, ignorando a entrada de 600 já paga hoje.",
      "Correta. O VP residual é 1500−600=900; a parcela futura equivalente é 900×1,10²=1089 reais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-004-04",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-004",
      "topic": "Taxa interna de retorno (TIR): interpretação básica",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. A TIR zera o VPL do fluxo. II. Em qualquer fluxo, a TIR é sempre única. III. Uma saída de R$ 400 hoje seguida de entrada de R$ 440 após um período tem TIR de 10%. Qual sequência?",
      "options": [
        "V, F, F",
        "V, F, V",
        "V, V, V",
        "F, F, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é correta porque 440/400−1=10%.",
        "Correta: I é verdadeira pela definição. II é falsa: fluxos não convencionais podem ter múltiplas TIR. III é verdadeira: 440/400−1=0,10.",
        "Incorreta: A II é falsa: a TIR nem sempre é única em fluxos complexos.",
        "Incorreta: A definição I é correta, não falsa."
      ],
      "explanation": "I é verdadeira pela definição. II é falsa: fluxos não convencionais podem ter múltiplas TIR. III é verdadeira: 440/400−1=0,10.",
      "concept": "TIR é a taxa r que satisfaz VPL(r)=0; para saída C hoje e entrada F em um período: −C+F/(1+r)=0.",
      "trap": "A unicidade da TIR não vale para todo fluxo imaginável.",
      "examTip": "Para fluxo simples, escreva o VPL com os sinais e datas. Verifique qual período corresponde à TIR e se o fluxo é convencional.",
      "newExample": "Um fluxo de −R$ 200 agora e +R$ 180 após um ano tem TIR=−10%, não positiva, pois 180/200=0,9.",
      "challenge": "Se o retorno após um ano fosse R$ 190 para investimento de R$ 200, qual seria a TIR?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-004-04",
    "optionComments": [
      "Incorreta. I é verdadeira e II falsa, mas III é verdadeira: 440/400−1=0,10, ou 10% em um período.",
      "Correta. A TIR é taxa que zera o VPL; fluxos não convencionais podem ter mais de uma raiz; neste fluxo de um período, a TIR é 10%.",
      "Incorreta. I e III são verdadeiras, mas II é falsa: mudanças sucessivas de sinal do fluxo podem permitir múltiplas TIRs.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira pela própria definição de taxa interna de retorno."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-004-07",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-004",
      "topic": "Taxa interna de retorno (TIR): interpretação básica",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Considere o fluxo hipotético −R$ 480 hoje e +R$ 600 em um período. Julgue: I. A TIR é 25%. II. A uma taxa de 20%, o VPL é positivo. III. A uma taxa de 30%, o VPL permanece positivo.",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A 20%, 600/1,2−480=20; a 30%, é negativo.",
        "Incorreta: 600/480−1=25%.",
        "Correta: I: 600/480−1=25%. II: 600/1,20−480=20. III: 600/1,30−480≈−18,46.",
        "Incorreta: 600/1,3≈461,54, inferior a 480."
      ],
      "explanation": "I: 600/480−1=25%. II: 600/1,20−480=20. III: 600/1,30−480≈−18,46.",
      "concept": "Em fluxo convencional, o VPL cai quando a taxa aumenta.",
      "trap": "Confundir taxa de referência e TIR.",
      "examTip": "Compare a taxa com a TIR e confira os sinais.",
      "newExample": "−100,+120: TIR 20%; VPL a 10%≈9,09.",
      "challenge": "−250,+300: VPL a 25%?",
      "desafioResposta": "300/1,25−250=−10.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-004-07",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também: 600/1,20−480=20; III é falsa porque 600/1,30−480≈−18,46.",
      "Incorreta. II é verdadeira e III falsa, porém I também é verdadeira: 600/480−1=25%.",
      "Correta. I: TIR=25%; II: VPL a 20%=20; III: VPL a 30%≈−18,46. Logo V, V, F.",
      "Incorreta. I e II são verdadeiras, mas III é falsa: acima da TIR de 25%, neste fluxo convencional, o VPL torna-se negativo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-004-08",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-004",
      "topic": "Taxa interna de retorno (TIR): interpretação básica",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Dois fluxos hipotéticos têm saída inicial de R$ 1.000. X recebe R$ 1.210 após dois períodos; Y recebe R$ 1.150 após um. As TIRs por período de X e Y são, respectivamente, ___ e ___.",
      "options": [
        "21%; 15%",
        "10,5%; 15%",
        "15%; 10%",
        "10%; 15%"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A taxa de X é acumulada em dois períodos, não periódica.",
        "Incorreta: Divide o retorno acumulado de X por dois, ignorando composição.",
        "Incorreta: Inverte as taxas dos fluxos.",
        "Correta: X: (1+i)²=1,21, logo i=10%. Y: 1+i=1,15, i=15%."
      ],
      "explanation": "X: (1+i)²=1,21, logo i=10%. Y: 1+i=1,15, i=15%.",
      "concept": "A TIR periódica depende do prazo e da equivalência composta.",
      "trap": "Ranking por entrada nominal, sem considerar tempo.",
      "examTip": "Isole 1+i antes de converter em porcentagem.",
      "newExample": "−500,+720 em dois períodos: TIR=20% por período.",
      "challenge": "−800,+968 em dois períodos: TIR?",
      "desafioResposta": "10% por período.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-004-08",
    "optionComments": [
      "Incorreta. 21% é a taxa acumulada de X nos dois períodos, não a taxa por período; Y rende 15% em um período.",
      "Incorreta. 10,5% divide 21% por dois de forma linear; no regime composto, a taxa por período é √1,21−1=10%.",
      "Incorreta. As taxas foram invertidas: X satisfaz (1+i)²=1,21 e Y satisfaz 1+i=1,15.",
      "Correta. X tem TIR=√(1210/1000)−1=10%; Y tem TIR=1150/1000−1=15%, ambas por período."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-02",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um serviço tem custo fixo de R$ 600 e custo variável de R$ 15 por atendimento. Qual o custo total de 20 atendimentos?",
      "options": [
        "R$ 900,00",
        "R$ 300,00",
        "R$ 12.300,00",
        "R$ 620,00"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Custo variável total=15×20=R$ 300. Somando o custo fixo uma vez, CT=600+300=R$ 900.",
        "Incorreta: Esquece os R$ 600 fixos da operação.",
        "Incorreta: Multiplica indevidamente a soma dos dois custos pelo total de atendimentos.",
        "Incorreta: Adiciona apenas 20 ao fixo, ignorando o custo unitário."
      ],
      "explanation": "Custo variável total=15×20=R$ 300. Somando o custo fixo uma vez, CT=600+300=R$ 900.",
      "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
      "trap": "Custo unitário deve multiplicar a quantidade, mas custo fixo não.",
      "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
      "newExample": "Custo fixo R$ 900 e variável R$ 15 por item: produzir 20 itens custa 900+15×20=R$ 1.200.",
      "challenge": "Se o custo variável passar a R$ 20 por item, quanto custará produzir 20 itens com custo fixo R$ 900?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-005-02",
    "optionComments": [
      "Correta. O custo variável total é 15×20=300; acrescentando o custo fixo de 600 uma única vez, o custo total é 900 reais.",
      "Incorreta. 300 representa somente o custo variável de 20 atendimentos, omitindo o custo fixo de 600.",
      "Incorreta. 12300 não corresponde à estrutura de custos: o custo fixo é incorrido uma única vez, não multiplicado pelo número de atendimentos.",
      "Incorreta. 620 soma a quantidade de atendimentos ao custo fixo, sem multiplicá-la pelo custo variável unitário de 15 reais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT060_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut060(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-060 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-060 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-060 contém IDs órfãos');return result;}
