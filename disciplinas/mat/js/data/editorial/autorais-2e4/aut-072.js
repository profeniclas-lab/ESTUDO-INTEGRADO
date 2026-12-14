// AUT-072: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-18-003-08",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-003",
      "topic": "Tempo e conversões de unidades",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Duas equipes registraram tempos em formatos distintos: A trabalhou 2,45 h decimais e B trabalhou 2h45min. Em quanto o tempo de B supera o de A?",
      "options": [
        "18 min",
        "0 min",
        "27 min",
        "45 min"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A=2h27min, pois 0,45×60=27. B=2h45min. Diferença=18 min.",
        "Incorreta: Iguala notação decimal e notação hora:minuto.",
        "Incorreta: É só a parte fracionária de A.",
        "Incorreta: É só a parte em minutos de B."
      ],
      "explanation": "A=2h27min, pois 0,45×60=27. B=2h45min. Diferença=18 min.",
      "concept": "A unidade decimal de hora vale 60 minutos, não 100.",
      "trap": "Comparar dígitos iguais em representações distintas.",
      "examTip": "Converta para minutos totais.",
      "newExample": "1,6 h=96 min; 1h50=110 min: diferença 14.",
      "challenge": "3,25 h e 3h40: diferença?",
      "desafioResposta": "25 min.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-003-08",
    "optionComments": [
      "Correta. A duração decimal de A é 2×60+0,45×60=147 min. B registra 2×60+45=165 min. A diferença é 165−147=18 minutos.",
      "Incorreta. Igualar 2,45 h a 2h45min ignora que 0,45 hora é uma fração de 60 minutos, ou 27 minutos; os registros diferem em 18.",
      "Incorreta. 27 min é a parte fracionária de 2,45 h convertida em minutos, não a diferença. Subtraia 27 de 45 para obter 18.",
      "Incorreta. 45 min é a parte em minutos do registro B; A também possui uma parte de 27 minutos além das duas horas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-004-02",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-004",
      "topic": "Área e unidades quadradas",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: 0,5 m² equivale a ____ cm²; 2 hectares equivalem a ____ m².",
      "options": [
        "500; 2.000",
        "5.000; 20.000",
        "50.000; 2.000",
        "5.000; 2.000"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Ambos os fatores estão reduzidos em dez vezes.",
        "Correta: 0,5×10.000=5.000 cm². Como 1 ha=10.000 m², dois hectares são 20.000 m².",
        "Incorreta: 0,5 m² não equivale a 50.000 cm², e 2 ha não são 2.000 m².",
        "Incorreta: Um hectare equivale a 10.000 m², e não a 1.000 m²."
      ],
      "explanation": "0,5×10.000=5.000 cm². Como 1 ha=10.000 m², dois hectares são 20.000 m².",
      "trap": "Confundir fatores de área com fatores de comprimento.",
      "newExample": "0,25 m²=2.500 cm²; 3 ha=30.000 m².",
      "challenge": "Converta 7.500 cm² em m².",
      "concept": "Em áreas, a conversão linear deve ser elevada ao quadrado: 1 m²=10⁴ cm²; 1 km²=10⁶ m².",
      "examTip": "Na troca de m² por cm² use 10.000, não 100; área não é comprimento.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-18-004-02",
    "optionComments": [
      "Incorreta. 500 cm² usa fator 1000 em vez de 100²=10000. Além disso 2 ha equivalem a 20000 m², não 2000.",
      "Correta. Como 1 m=100 cm, 1 m²=10000 cm²; metade equivale a 5000 cm². Um hectare contém 10000 m², logo dois contêm 20000 m².",
      "Incorreta. 50000 cm² correspondem a 5 m², dez vezes a medida proposta. 2000 m² equivalem a 0,2 ha, não 2 ha.",
      "Incorreta. A primeira conversão está certa, mas a segunda não: 2×10000=20000 m². As duas lacunas precisam estar corretas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-004-08",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-004",
      "topic": "Área e unidades quadradas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Uma maquete usa escala linear 1:200. Uma superfície retangular na maquete mede 15 cm por 8 cm. I. A área real é 480 m². II. A razão entre áreas real e da maquete, expressas na mesma unidade, é 40.000. III. Se as dimensões da maquete dobrassem mantendo a escala, a área real correspondente dobraria. Quais estão corretas?",
      "options": [
        "I e III, apenas",
        "II e III, apenas",
        "I, II e III",
        "I e II, apenas"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é verdadeira; dobrar ambos os lados quadruplica a área.",
        "Incorreta: I é verdadeira: lados reais 30 e 16 m.",
        "Incorreta: III confunde escala linear com quadrática.",
        "Correta: Lados reais=15×200 cm=30 m e 8×200 cm=16 m. Área=480 m². Razão quadrada=200²=40.000. Dobrar ambos dá quatro vezes a área."
      ],
      "explanation": "Lados reais=15×200 cm=30 m e 8×200 cm=16 m. Área=480 m². Razão quadrada=200²=40.000. Dobrar ambos dá quatro vezes a área.",
      "concept": "Escala linear k gera escala de áreas k².",
      "trap": "Aplicar 200 à área diretamente.",
      "examTip": "Converta cada dimensão como checagem alternativa.",
      "newExample": "Escala 1:100 e 3×4 cm: área real 12 m².",
      "challenge": "Escala 1:50, área maquete 16 cm²: área real em m²?",
      "desafioResposta": "16×2.500 cm²=4 m².",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-004-08",
    "optionComments": [
      "Incorreta. I é verdadeira: os lados reais são 30 e 16 m. III é falsa, porque dobrar os dois lados multiplica a área por 2²=4. II também é verdadeira.",
      "Incorreta. II é verdadeira: a razão de áreas é 200²=40000. I também é verdadeira, pois 30×16=480 m²; III é falsa.",
      "Incorreta. III invalida o conjunto: área é produto de duas dimensões, então dobrar ambas quadruplica o resultado, mantendo a mesma escala.",
      "Correta. 15 cm×200=30 m e 8 cm×200=16 m, área real 480 m². A razão de áreas é 200²=40000. Dobrar ambos os lados quadruplica, não duplica, a área. Apenas I e II."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-005-07",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-005",
      "topic": "Velocidade e grandezas compostas",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma impressora produz 24 páginas/min e outra 0,5 página/s. Trabalham simultaneamente durante 7min30s, sem interrupção. Quantas páginas completas são produzidas ao todo?",
      "options": [
        "360",
        "405",
        "180",
        "378"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Trata a segunda como 24 páginas/min e soma 48×7,5.",
        "Correta: 0,5 página/s=30 páginas/min. Juntas: 54 páginas/min durante 7,5 min. Total=405.",
        "Incorreta: Considera só a primeira impressora.",
        "Incorreta: Usa 7 min em vez de 7,5 min: 54×7."
      ],
      "explanation": "0,5 página/s=30 páginas/min. Juntas: 54 páginas/min durante 7,5 min. Total=405.",
      "concept": "Taxas de produção simultânea podem ser somadas após compatibilizar unidades.",
      "trap": "Confundir 7min30s com 7,30 min.",
      "examTip": "Converta produção e duração para a mesma base temporal.",
      "newExample": "15 páginas/min + 0,25 página/s =30 páginas/min.",
      "challenge": "12 páginas/min + 0,3 página/s por 5 min: total?",
      "desafioResposta": "150 páginas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-005-07",
    "optionComments": [
      "Incorreta. 360 resultaria de 48×7,5, como se ambas produzissem 24 páginas por minuto. A segunda produz 0,5×60=30 páginas por minuto.",
      "Correta. Converta as taxas para páginas/minuto: 24+0,5×60=54. O tempo 7min30s é 7,5 min; 54×7,5=405 páginas.",
      "Incorreta. 180 é a produção da primeira impressora, 24×7,5. A segunda também produz 30×7,5=225 páginas.",
      "Incorreta. 378 corresponde a 54×7, omitindo os 30 segundos finais, nos quais são produzidas mais 27 páginas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-005-08",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-005",
      "topic": "Velocidade e grandezas compostas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Uma bomba transfere 90 L/min; outra, 1,2 L/s. Ambas operam juntas por 2min30s. Julgue: I. A segunda fornece 72 L/min. II. Juntas transferem 405 L nesse intervalo. III. A primeira fornece menos volume que a segunda.",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 162×2,5=405 e 90>72.",
        "Incorreta: 1,2×60=72 confirma I.",
        "Correta: I: 1,2×60=72. II: (90+72)×2,5=405. III: primeira fornece 225 L, segunda 180 L.",
        "Incorreta: 90 L/min é maior do que 72 L/min."
      ],
      "explanation": "I: 1,2×60=72. II: (90+72)×2,5=405. III: primeira fornece 225 L, segunda 180 L.",
      "concept": "Vazão é volume por tempo; taxas compatíveis somam-se.",
      "trap": "Comparar números sem unidades e confundir 2,5 min com 2,30 min.",
      "examTip": "Compare vazões na mesma escala antes de multiplicar pelo prazo.",
      "newExample": "2 L/s=120 L/min; em meio minuto, 60 L.",
      "challenge": "Duas bombas de 30 L/min e 0,25 L/s por 4 min: volume?",
      "desafioResposta": "180 L.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-005-08",
    "optionComments": [
      "Incorreta. II é verdadeira, pois (90+72)×2,5=405. III é falsa, já que a primeira transfere 225 L e a segunda 180 L.",
      "Incorreta. I é verdadeira: 1,2 L/s×60 s/min=72 L/min. II também é verdadeira, enquanto III é falsa.",
      "Correta. A segunda fornece 72 L/min. Em 2,5 min, a primeira transfere 225 L e a segunda 180 L, total 405 L. A primeira fornece mais volume. V,V,F.",
      "Incorreta. III é falsa: com o mesmo tempo de funcionamento, 90 L/min produz volume maior que 72 L/min, não menor."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-001-02",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-001",
      "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o valor de 7,5% de 320?",
      "options": [
        "240",
        "24",
        "32",
        "2,4"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Toma 75% de 320 em vez de 7,5%.",
        "Correta: 7,5/100=0,075. Multiplique 320×0,075=24.",
        "Incorreta: Calcula 10%, e não 7,5%.",
        "Incorreta: Erra uma casa decimal ao converter o percentual."
      ],
      "explanation": "7,5/100=0,075. Multiplique 320×0,075=24. A regra utilizada é: p% = p/100; parte percentual = taxa decimal × base. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "p% = p/100; parte percentual = taxa decimal × base.",
      "trap": "Converter 7,5% corretamente: 0,075, e não 0,75.",
      "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
      "newExample": "7% equivale a 0,07 e 7/100; 7% de 300 são 21 unidades.",
      "challenge": "Qual porcentagem corresponde à razão 7/20?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-001-02",
    "optionComments": [
      "Incorreta. 240 é 75% de 320; 7,5% é dez vezes menor que 75%, portanto o produto deve ser 24.",
      "Correta. 7,5% significa 7,5/100=0,075. Multiplicando 320 por 0,075, obtém-se 24.",
      "Incorreta. 32 corresponde a 10% de 320. A taxa pedida é 7,5%, que produz 24.",
      "Incorreta. 2,4 corresponde a 0,75% de 320, dez vezes menor que a taxa informada."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-001-03",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-001",
      "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 0,4 equivale a 40%. II. 120% de 50 é igual a 60. III. 30% de 80 é igual a 30. Qual a sequência V/F?",
      "options": [
        "V, F, V",
        "F, V, V",
        "V, V, V",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é verdadeira e III é falsa.",
        "Incorreta: I é verdadeira, portanto não começa por F.",
        "Incorreta: III é falsa: 30% de 80 são 24.",
        "Correta: I: 0,4×100=40%; II: 1,2×50=60; III: 0,3×80=24, e não 30."
      ],
      "explanation": "I: 0,4×100=40%; II: 1,2×50=60; III: 0,3×80=24, e não 30. A regra utilizada é: p% = p/100; parte percentual = taxa decimal × base. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "p% = p/100; parte percentual = taxa decimal × base.",
      "trap": "Usar 30 como resultado porque a taxa é 30%.",
      "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
      "newExample": "125% de 80 corresponde a 1,25×80=100, mais do que o total inicial.",
      "challenge": "Quanto vale 125% de 40?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-001-03",
    "optionComments": [
      "Incorreta. II é verdadeira: 120% de 50 é 1,2×50=60. III é falsa, pois 0,30×80=24.",
      "Incorreta. I é verdadeira: 0,4=40/100=40%. III é falsa, já que 30% de 80 são 24.",
      "Incorreta. III não é verdadeira: a taxa de 30% atua sobre a base 80 e resulta em 24, não 30.",
      "Correta. I: 0,4×100=40%. II: 1,2×50=60. III: 0,3×80=24, não 30. Sequência V,V,F."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-001-04",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-001",
      "topic": "MAT-08-001 — O que representam 15% e 0,15? Como calcular 15% de 240?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "A taxa de aprovação de um setor passou de 40% para 50%. Qual foi o crescimento RELATIVO da taxa, tomando como base o percentual inicial?",
      "options": [
        "50%",
        "25%",
        "10%",
        "20%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Toma o percentual final como aumento.",
        "Correta: A variação em pontos percentuais é 50−40=10 p.p. O crescimento relativo é 10/40=0,25=25%.",
        "Incorreta: Corresponde aos pontos percentuais, não à variação relativa.",
        "Incorreta: Divide a diferença por 50, base final indevida."
      ],
      "explanation": "A variação em pontos percentuais é 50−40=10 p.p. O crescimento relativo é 10/40=0,25=25%.",
      "concept": "p% = p/100; parte percentual = taxa decimal × base.",
      "trap": "Distinguir aumento de pontos percentuais de crescimento percentual da taxa inicial.",
      "examTip": "Em porcentagens, escreva sempre a base: “12% de quê?”.",
      "newExample": "0,6 representa 60%; assim, 60% de 45 são 27.",
      "challenge": "Que fração centesimal equivale a 0,6?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-001-04",
    "optionComments": [
      "Incorreta. 50% é a taxa final, não o crescimento relativo. A diferença de 10 pontos percentuais deve ser comparada à taxa inicial de 40%.",
      "Correta. A taxa cresce de 40 para 50%, isto é, 10 pontos percentuais. Dividindo a diferença pela base inicial, 10/40=0,25=25%.",
      "Incorreta. 10 expressa a diferença em pontos percentuais. O crescimento relativo é 10/40, ou 25%, e não 10%.",
      "Incorreta. 20% resulta de 10/50, tomando a taxa final como base. A base solicitada é a inicial, 40%."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-002-04",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-002",
      "topic": "MAT-08-002 — Se 36 representa 12% de um total, como descobrir esse total?",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. 60 corresponde a 25% de 240. II. 75 corresponde a 30% de 250. III. Se 90 é 45% de um total, o total é 150. Assinale a alternativa correta.",
      "options": [
        "Somente II e III",
        "I, II e III",
        "Somente I e II",
        "Somente I e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é falsa e I é verdadeira.",
        "Incorreta: Inclui III, que é falsa.",
        "Correta: I: 60/240=25%, verdadeira; II: 75/250=30%, verdadeira; III: 90/0,45=200, não 150.",
        "Incorreta: III é falsa e II é verdadeira."
      ],
      "explanation": "I: 60/240=25%, verdadeira; II: 75/250=30%, verdadeira; III: 90/0,45=200, não 150.",
      "concept": "Se P = r×T, então T=P/r e r=P/T, desde que os denominadores sejam não nulos.",
      "trap": "Para encontrar o total, divida a parte pela porcentagem decimal.",
      "examTip": "Para descobrir o preço original, divida pelo fator remanescente, não acrescente ao preço final a mesma porcentagem.",
      "newExample": "Depois de retirar 30% de um estoque restaram 140 itens; o estoque original era 140/0,70=200.",
      "challenge": "Se permanecem 105 itens após retirar 30%, quantos existiam antes?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-002-04",
    "optionComments": [
      "Incorreta. II é verdadeira, mas III é falsa: 90/0,45=200. I também é verdadeira, pois 0,25×240=60.",
      "Incorreta. III invalida o conjunto: 45% de 150 seriam 67,5, não 90. O total correto seria 200.",
      "Correta. I: 60/240=0,25. II: 75/250=0,30. III: 90/0,45=200, não 150. Apenas I e II.",
      "Incorreta. I é verdadeira, mas III é falsa, pois o total que satisfaz 0,45T=90 é 200; II também é verdadeira."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-003-02",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-003",
      "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um serviço de R$ 280 sofre reajuste único de 15% para cima. Qual é o novo preço?",
      "options": [
        "R$ 295,00",
        "R$ 238,00",
        "R$ 325,00",
        "R$ 322,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Soma 15 reais em lugar de 15% do valor.",
        "Incorreta: Aplica desconto de 15% em lugar de aumento.",
        "Incorreta: Arredonda o acréscimo erroneamente.",
        "Correta: O acréscimo é 280×0,15=R$ 42. Valor final=280+42=R$ 322."
      ],
      "explanation": "O acréscimo é 280×0,15=R$ 42. Valor final=280+42=R$ 322. A regra utilizada é: Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
      "trap": "15% de R$ 280 é R$ 42, não R$ 15.",
      "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
      "newExample": "Aumento de 12% usa fator 1,12: R$ 250 tornam-se R$ 280.",
      "challenge": "Após aumento de 12%, quanto passa a custar um item de R$ 150?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-003-02",
    "optionComments": [
      "Incorreta. 295 acrescenta R$ 15 como valor fixo; o reajuste é de 15% de R$ 280, ou R$ 42.",
      "Incorreta. 238 resulta de 280×0,85, isto é, desconto de 15%, mas o enunciado exige aumento.",
      "Incorreta. 325 adiciona R$ 45, equivalentes a aproximadamente 16,07% de 280, não aos 15% solicitados.",
      "Correta. O aumento vale 280×0,15=42 reais. O preço final é 280+42=322 reais, ou 280×1,15."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-003-03",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-003",
      "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma cadeira de escritório é vendida por R$ 360 APÓS desconto único de 20% sobre seu preço original. Qual era o preço antes do desconto?",
      "options": [
        "R$ 288,00",
        "R$ 450,00",
        "R$ 432,00",
        "R$ 400,00"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Aplica novo desconto de 20% sobre o preço já descontado.",
        "Correta: O valor final representa 80% do original: 0,80×P=360, logo P=360/0,80=R$ 450.",
        "Incorreta: Aumenta o preço final em 20%, mas usa base errada.",
        "Incorreta: Acrescenta uma quantia insuficiente, sem dividir pelo fator."
      ],
      "explanation": "O valor final representa 80% do original: 0,80×P=360, logo P=360/0,80=R$ 450.",
      "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
      "trap": "Para reverter desconto, divida pelo fator 0,80, não aumente 20% o valor final.",
      "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
      "newExample": "Desconto de 35% usa fator 0,65: R$ 200 tornam-se R$ 130.",
      "challenge": "Com desconto de 35%, quanto se paga por um item de R$ 80?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-003-03",
    "optionComments": [
      "Incorreta. 288 é 360×0,8, um segundo desconto sobre o valor já reduzido. Para recuperar o original, deve-se dividir por 0,8.",
      "Correta. Após desconto de 20%, paga-se 80% do original. Assim 0,8P=360 e P=450 reais; 450−90=360 confirma.",
      "Incorreta. 432 resulta de 360×1,2; esse aumento toma o preço final como base e não desfaz um desconto calculado sobre o original.",
      "Incorreta. 400 teria preço descontado de 400×0,8=320, não 360. O original deve satisfazer a equação 0,8P=360."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-003-04",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-003",
      "topic": "MAT-08-003 — Qual fator multiplicativo usar para um aumento de 20% e um desconto de 20%? Um produto de R$ 150 sofre desconto de 20%: qual o preço?",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe o reajuste ao fator multiplicativo: 1. Aumento de 25%; 2. Desconto de 15%; 3. Aumento de 40%. Fatores: (a) 1,40; (b) 0,85; (c) 1,25. Qual associação é correta?",
      "options": [
        "1-a, 2-c, 3-b",
        "1-b, 2-a, 3-c",
        "1-c, 2-a, 3-b",
        "1-c, 2-b, 3-a"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Inverte fatores de aumento e desconto.",
        "Incorreta: Associa um desconto a um fator maior que 1.",
        "Incorreta: Troca o desconto de 15% com o aumento de 40%.",
        "Correta: Aumento soma à unidade: 25%→1,25 e 40%→1,40; desconto subtrai: 15%→0,85."
      ],
      "explanation": "Aumento soma à unidade: 25%→1,25 e 40%→1,40; desconto subtrai: 15%→0,85.",
      "concept": "Aumento de p%: multiplique por (1+p/100); desconto de p%: por (1−p/100).",
      "trap": "Desconto gera fator menor que 1; aumento gera fator maior que 1.",
      "examTip": "Confira o sentido: preço descontado deve ficar menor que o original e preço reajustado deve ficar maior.",
      "newExample": "Um preço de R$ 80 recebe dois descontos sucessivos de 10% e 5%: 80×0,90×0,95=R$ 68,40.",
      "challenge": "Dois descontos de 10% e 5% equivalem a qual redução percentual única?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-003-04",
    "optionComments": [
      "Incorreta. 1 deveria ser 1,25 (c), não 1,40; 2 exige fator menor que 1, e 3 é 1,40. A associação não respeita os sinais.",
      "Incorreta. Aumento de 25% requer 1,25, não 0,85. Desconto de 15% requer 0,85, não 1,40; aumento de 40% requer 1,40.",
      "Incorreta. 1 está certo, mas desconto de 15% corresponde a 0,85 e aumento de 40% a 1,40, não o inverso.",
      "Correta. O fator de aumento é 1+p e o de desconto 1−p: 25%→1,25 (c); 15% de desconto→0,85 (b); 40%→1,40 (a)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-004-02",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma compra de R$ 200 sofre aumento de 20% seguido de desconto de 10% sobre o preço reajustado. Qual o valor final?",
      "options": [
        "R$ 216,00",
        "R$ 220,00",
        "R$ 200,00",
        "R$ 180,00"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Multiplique os fatores: 200×1,20×0,90=R$ 216,00.",
        "Incorreta: Soma as taxas de forma indevida (aumento líquido de 10%).",
        "Incorreta: Presume que as taxas se anulam.",
        "Incorreta: Aplica desconto líquido de 10% à base original."
      ],
      "explanation": "Multiplique os fatores: 200×1,20×0,90=R$ 216,00. A regra utilizada é: Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
      "trap": "O desconto incide sobre R$ 240, não sobre R$ 200.",
      "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
      "newExample": "Dois aumentos de 10% dão fator 1,1²=1,21, equivalente a 21%, não 20%.",
      "challenge": "Duas elevações seguidas de 20% produzem qual variação percentual acumulada?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-004-02",
    "optionComments": [
      "Correta. Após o aumento, 200×1,20=240. O desconto incide sobre 240: 240×0,90=216 reais. O fator acumulado é 1,08.",
      "Incorreta. 220 corresponde a somar algebricamente +20% e −10%, como se ambas incidissem sobre 200. A segunda taxa incide sobre 240.",
      "Incorreta. As taxas não se cancelam: 1,20×0,90=1,08, portanto o valor final é 8% superior ao original.",
      "Incorreta. 180 corresponde a aplicar apenas o desconto de 10% a 200, omitindo o reajuste anterior para 240."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-004-03",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. Dois descontos sucessivos de 20% equivalem a desconto único de 36%. II. Aumento de 15% e desconto de 15% cancelam-se exatamente. III. Aumentos sucessivos de 20% e 10% equivalem a aumento de 32%. Indique a sequência.",
      "options": [
        "F, F, V",
        "V, F, F",
        "V, F, V",
        "V, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é verdadeira: 0,8²=0,64.",
        "Incorreta: III é verdadeira: 1,20×1,10=1,32.",
        "Correta: I: 0,8²=0,64, logo 36% de desconto. II: 1,15×0,85=0,9775, queda de 2,25%. III: 1,2×1,1=1,32, aumento de 32%.",
        "Incorreta: II é falsa e III verdadeira."
      ],
      "explanation": "I: 0,8²=0,64, logo 36% de desconto. II: 1,15×0,85=0,9775, queda de 2,25%. III: 1,2×1,1=1,32, aumento de 32%.",
      "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
      "trap": "Taxas sucessivas são compostas, não simplesmente somadas.",
      "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
      "newExample": "Um desconto de 50% seguido de aumento de 50% dá fator 0,5×1,5=0,75: perda final de 25%.",
      "challenge": "Qual aumento percentual recupera exatamente um preço depois de desconto de 50%?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira: dois descontos deixam 0,8×0,8=0,64 do preço, o que equivale a redução de 36%.",
      "Incorreta. III é verdadeira: 1,20×1,10=1,32, portanto o aumento acumulado é 32%, não 30%.",
      "Correta. I: 0,8²=0,64, desconto de 36%. II: 1,15×0,85=0,9775, redução de 2,25%, não cancelamento. III: 1,2×1,1=1,32. V,F,V.",
      "Incorreta. II é falsa, pois o produto dos fatores é 0,9775, diferente de 1; III é verdadeira porque o produto é 1,32."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-004-04",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "topic": "MAT-08-004 — Um preço aumenta 10% e depois diminui 10%. Ele retorna ao inicial?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "O preço de um item era R$ 500. Sofreu dois aumentos sucessivos de 10% e depois desconto de 20% sobre o preço obtido. Qual é o preço final?",
      "options": [
        "R$ 484,00",
        "R$ 480,00",
        "R$ 500,00",
        "R$ 520,00"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Preço final=500×1,10×1,10×0,80=R$ 484. A variação acumulada é −3,2%.",
        "Incorreta: Soma os aumentos para obter R$ 600, depois desconta 20% desse valor (R$ 480), ignorando a composição correta.",
        "Incorreta: Supõe que os percentuais se cancelam.",
        "Incorreta: Considera aumento líquido, embora o fator acumulado seja 0,968."
      ],
      "explanation": "Preço final=500×1,10×1,10×0,80=R$ 484. A variação acumulada é −3,2%.",
      "concept": "Variações sucessivas se compõem por produto de fatores, não por soma simples de taxas.",
      "trap": "Dois aumentos de 10% geram 21% e não 20% de aumento total.",
      "examTip": "Monte uma linha de fatores e só depois multiplique; a soma das porcentagens é pegadinha frequente.",
      "newExample": "Um índice passa de 120 a 132 e então a 126; a variação acumulada é 126/120−1=5%.",
      "challenge": "Se o índice passar de 120 a 126, de quanto foi a variação percentual total?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-004-04",
    "optionComments": [
      "Correta. Os dois aumentos geram 500×1,1²=605 reais. Aplicando 20% de desconto, 605×0,8=484; a variação total é −3,2%.",
      "Incorreta. 480 decorre de somar os aumentos como 20% sobre 500 e depois reduzir 600 em 20%. O segundo aumento deve incidir sobre 550.",
      "Incorreta. 500 pressupõe cancelamento das taxas. O fator real é 1,1²×0,8=0,968, inferior a 1.",
      "Incorreta. 520 corresponderia a aumento líquido de 4%; o fator acumulado 0,968 representa redução de 3,2%, não aumento."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT072_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut072(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-072 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-072 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-072 contém IDs órfãos');return result;}
