// AUT-071: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-07-004-03",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-004",
      "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma sala retangular aparece em planta de escala 1:250 como um retângulo de 4 cm por 6 cm. Qual é a área real da sala, em metros quadrados?",
      "options": [
        "24 m²",
        "150 m²",
        "60 m²",
        "1.500 m²"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Usa diretamente a área 4×6 do desenho, ignorando a escala.",
        "Correta: Cada centímetro representa 2,5 metros. As medidas reais são 10 m e 15 m, portanto área=10×15=150 m².",
        "Incorreta: Aplica incorretamente a escala apenas a um dos lados.",
        "Incorreta: Introduz fator de dez indevido na área."
      ],
      "explanation": "Cada centímetro representa 2,5 metros. As medidas reais são 10 m e 15 m, portanto área=10×15=150 m².",
      "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
      "trap": "A escala é linear; áreas exigem converter ambas as dimensões.",
      "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
      "newExample": "Na escala 1:2000, uma distância real de 100 m (10.000 cm) aparece com 10.000/2000=5 cm no mapa.",
      "challenge": "Na escala 1:2000, quantos metros reais representam 2 cm no mapa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-004-03",
    "optionComments": [
      "Incorreta. 4×6=24 é a área no desenho em cm²; não é a área real em m². Cada comprimento deve ser ampliado pela escala.",
      "Correta. Na escala 1:250, 1 cm representa 250 cm=2,5 m. Os lados reais são 4×2,5=10 m e 6×2,5=15 m; área=150 m².",
      "Incorreta. 60 resulta de multiplicar 24 por apenas 2,5. Como área envolve duas dimensões, o fator em m² é 2,5²=6,25.",
      "Incorreta. 1500 m² é dez vezes a área correta. As dimensões 10 m e 15 m dão 150 m², sem fator decimal adicional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-004-04",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-004",
      "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as situações a seus comprimentos reais: 1. 2 cm em 1:50; 2. 3 cm em 1:200; 3. 5 cm em 1:10.000. Coluna de resultados: (a) 500 m; (b) 1 m; (c) 6 m. Qual associação é correta?",
      "options": [
        "1-a, 2-b, 3-c",
        "1-c, 2-a, 3-b",
        "1-b, 2-a, 3-c",
        "1-b, 2-c, 3-a"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Confunde grandezas de escalas muito diferentes.",
        "Incorreta: Atribui 6 m ao primeiro mapa, embora 2×50=100 cm.",
        "Incorreta: Inverte as correspondências 2 e 3.",
        "Correta: 1: 2×50=100 cm=1m (b). 2: 3×200=600 cm=6m (c). 3: 5×10.000=50.000 cm=500m (a)."
      ],
      "explanation": "1: 2×50=100 cm=1m (b). 2: 3×200=600 cm=6m (c). 3: 5×10.000=50.000 cm=500m (a).",
      "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
      "trap": "Sempre converter para centímetros antes de associar.",
      "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
      "newExample": "Um muro real mede 24 m; na escala 1:400 seu desenho mede 2400/400=6 cm.",
      "challenge": "Na escala 1:400, quantos centímetros no desenho representam 12 m reais?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-004-04",
    "optionComments": [
      "Incorreta. O primeiro segmento representa 2×50=100 cm=1 m, não 500 m; o segundo representa 6 m e o terceiro 500 m.",
      "Incorreta. O primeiro segmento representa 1 m, não 6 m. O segundo representa 6 m, não 500 m; o terceiro é 500 m.",
      "Incorreta. A primeira associação está correta, mas a segunda é 3×200=600 cm=6 m e a terceira é 5×10000=50000 cm=500 m.",
      "Correta. 1: 2×50/100=1 m (b); 2: 3×200/100=6 m (c); 3: 5×10000/100=500 m (a)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-005-02",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-005",
      "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Uma equipe registra 900 protocolos em 6 horas, com ritmo médio constante. Sua produtividade é de ____ protocolos por hora; em 2 horas registrará ____.",
      "options": [
        "150 e 300",
        "180 e 360",
        "150 e 450",
        "135 e 270"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A taxa é 900/6=150 protocolos/hora; em duas horas, 150×2=300 protocolos.",
        "Incorreta: Divide por 5 horas, embora o enunciado informe 6.",
        "Incorreta: Mantém a taxa correta, mas multiplica por 3 horas.",
        "Incorreta: Subestima a produção/hora ao dividir inadequadamente."
      ],
      "explanation": "A taxa é 900/6=150 protocolos/hora; em duas horas, 150×2=300 protocolos.",
      "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
      "trap": "Uma taxa por hora deve ser multiplicada pelo número correto de horas.",
      "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
      "newExample": "Um carro percorre 150 km em 2,5 horas; velocidade média=150/2,5=60 km/h.",
      "challenge": "Mantendo a média de 60 km/h, quanto tempo são necessários para percorrer 210 km?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-005-02",
    "optionComments": [
      "Correta. A taxa média é 900/6=150 protocolos/h. Mantendo o ritmo durante duas horas, a produção é 150×2=300.",
      "Incorreta. 180 protocolos/h implicaria 1080 em seis horas, acima dos 900 registrados; portanto 360 em duas horas também está incorreto.",
      "Incorreta. A taxa de 150/h está correta, mas 450 corresponde a três horas, e não duas.",
      "Incorreta. 135 protocolos/h produziria 810 em seis horas, incompatível com os 900 informados."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-005-03",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-005",
      "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um motorista faz a ida de 120 km a 60 km/h e retorna pelo mesmo trajeto de 120 km a 40 km/h. Qual é a velocidade média do percurso completo, sem paradas?",
      "options": [
        "52 km/h",
        "60 km/h",
        "48 km/h",
        "50 km/h"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Utiliza ponderação incorreta dos tempos.",
        "Incorreta: Considera apenas a velocidade de ida.",
        "Correta: Ida: 120/60=2 h. Volta: 120/40=3 h. Total: 240 km/5 h=48 km/h.",
        "Incorreta: Calcula média simples das velocidades 60 e 40, inválida para tempos distintos."
      ],
      "explanation": "Ida: 120/60=2 h. Volta: 120/40=3 h. Total: 240 km/5 h=48 km/h.",
      "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
      "trap": "Velocidade média é distância total dividida por tempo total.",
      "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
      "newExample": "Quatro trabalhadores produzem juntos 120 peças em 3 horas; taxa da equipe=120/3=40 peças/h.",
      "challenge": "Se a equipe produz 40 peças/h, quantas peças fará em 5 horas na mesma taxa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-005-03",
    "optionComments": [
      "Incorreta. 52 km/h exigiria tempo total 240/52≈4,62 h, inferior às cinco horas reais. A média usa distância total dividida por tempo total.",
      "Incorreta. 60 km/h é a velocidade da ida; a volta leva três horas a 40 km/h e precisa entrar na média.",
      "Correta. A ida dura 120/60=2 h e a volta 120/40=3 h. Distância total 240 km em cinco horas: 48 km/h.",
      "Incorreta. 50 é a média aritmética simples de 60 e 40, válida para tempos iguais; aqui os tempos são duas e três horas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-005-04",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-005",
      "topic": "MAT-07-005 — Como calcular velocidade e produtividade médias? Se um veículo percorre 180 km em 3 horas, qual é a velocidade média?",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um automóvel consome 8 litros de combustível a cada 100 km. Partindo com 35 litros no tanque, quanto restará após percorrer 375 km com o mesmo consumo médio?",
      "options": [
        "5 litros",
        "3 litros",
        "8 litros",
        "10 litros"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O consumo total é 8×(375/100)=30 L. Restam 35−30=5 L.",
        "Incorreta: Superestima o consumo total em 2 L.",
        "Incorreta: Subestima a distância percorrida na conversão por 100 km.",
        "Incorreta: Calcula o gasto de 25 L, quando o correto é 30 L."
      ],
      "explanation": "O consumo total é 8×(375/100)=30 L. Restam 35−30=5 L. A regra utilizada é: Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Velocidade média = distância total/tempo total; produtividade = unidades produzidas/tempo; consumo = quantidade consumida/distância, conforme a unidade.",
      "trap": "Consumo L/100 km é distinto de autonomia em km/L.",
      "examTip": "Converter minutos em fração de hora é essencial; velocidade média pondera tempo, não trechos automaticamente.",
      "newExample": "Um aparelho consome 12 kWh em 4 horas; consumo médio por hora=12/4=3 kWh/h, sem inferir potência instantânea.",
      "challenge": "Se um aparelho consome 3 kWh por hora, qual consumo estimado em 6 horas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-005-04",
    "optionComments": [
      "Correta. O consumo por quilômetro é 8/100=0,08 L. Em 375 km, gasta-se 30 L; o saldo é 35−30=5 L.",
      "Incorreta. Um saldo de 3 L exigiria gasto de 32 L, correspondente a 400 km no mesmo consumo, não 375 km.",
      "Incorreta. Um saldo de 8 L significa gasto de 27 L, insuficiente para os 375 km: 375×0,08=30 L.",
      "Incorreta. Um saldo de 10 L supõe consumo de 25 L, enquanto os 375 km requerem 30 L."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-02",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Quantos metros correspondem a 0,035 quilômetro?",
      "options": [
        "0,35 m",
        "3,5 m",
        "350 m",
        "35 m"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: 0,35 m seria mil vezes menor do que o valor real.",
        "Incorreta: 3,5 m usa fator 100, insuficiente para quilômetros.",
        "Incorreta: 350 m resultaria de multiplicar por 10.000.",
        "Correta: 0,035×1000=35; cada quilômetro contém mil metros."
      ],
      "explanation": "0,035×1000=35; cada quilômetro contém mil metros. A regra utilizada é: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Mover a vírgula uma casa a mais ou a menos ao trocar km por m.",
      "newExample": "0,006 km=6 m, pois 0,006×1000=6.",
      "challenge": "Quantos centímetros há em 0,012 km?",
      "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
      "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-18-001-02",
    "optionComments": [
      "Incorreta. 0,35 m corresponde a 0,00035 km, cem vezes menos que a distância informada; 1 km=1000 m.",
      "Incorreta. 3,5 m resultaria de multiplicar por 100, mas o fator de quilômetros para metros é 1000.",
      "Incorreta. 350 m corresponde a 0,35 km, dez vezes a medida original de 0,035 km.",
      "Correta. Cada quilômetro contém 1000 metros. Logo 0,035×1000=35 m."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-04",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três perfis metálicos medem 125 cm cada e serão alinhados sem sobreposição. Qual o comprimento total, em metros?",
      "options": [
        "37,5 m",
        "3,75 m",
        "0,375 m",
        "375 m"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 37,5 m surge ao dividir por apenas 10, como se 1 m=10 cm.",
        "Correta: 3×125=375 cm; dividindo por 100, obtemos 3,75 m.",
        "Incorreta: 0,375 m divide por 1000 indevidamente.",
        "Incorreta: 375 é o valor em centímetros, não em metros."
      ],
      "explanation": "3×125=375 cm; dividindo por 100, obtemos 3,75 m. A regra utilizada é: No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Somar valores em cm e apresentar o resultado como se estivesse em m.",
      "newExample": "Dois segmentos de 80 cm somam 160 cm=1,6 m.",
      "challenge": "Quantos segmentos de 75 cm cabem, sem cortes, em um total de 3 m?",
      "concept": "No SI, prefixos indicam multiplicadores decimais das unidades: k=10³; c=10⁻²; m=10⁻³.",
      "examTip": "Quando a unidade está elevada ao quadrado ou ao cubo, o fator decimal também deve ser elevado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-18-001-04",
    "optionComments": [
      "Incorreta. 37,5 m equivale a 3750 cm; os três perfis totalizam 375 cm, não 3750.",
      "Correta. Três perfis sem sobreposição somam 3×125=375 cm. Dividindo por 100, o comprimento é 3,75 m.",
      "Incorreta. 0,375 m resulta de dividir por 1000, mas a relação correta é 100 cm por metro.",
      "Incorreta. 375 é o total em centímetros. Se interpretado como metros, corresponderia a 37500 cm."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-06",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um mapa digital registra três trechos consecutivos de um percurso: 0,018 km; 16.500 mm; 1.250 cm. Qual é o comprimento total em metros?",
      "options": [
        "35,75 m",
        "34,5 m",
        "47 m",
        "46,5 m"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Trata 1.250 cm como 1,25 m, reduzindo 11,25 m.",
        "Incorreta: Soma só os dois primeiros trechos.",
        "Correta: 0,018 km=18 m; 16.500 mm=16,5 m; 1.250 cm=12,5 m. Total=47 m.",
        "Incorreta: Despreza os 50 cm do último trecho, usando apenas 12 m."
      ],
      "explanation": "0,018 km=18 m; 16.500 mm=16,5 m; 1.250 cm=12,5 m. Total=47 m.",
      "concept": "Converta todos os termos para a mesma unidade antes de somar.",
      "trap": "Somar valores numéricos com escalas diferentes.",
      "examTip": "Escreva a unidade ao lado de cada parcela.",
      "newExample": "0,006 km+250 cm=6+2,5=8,5 m.",
      "challenge": "0,025 km+8.000 mm+350 cm em m?",
      "desafioResposta": "36,5 m.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-001-06",
    "optionComments": [
      "Incorreta. 35,75 m resulta de somar 18+16,5+1,25, convertendo incorretamente 1250 cm; o último trecho vale 12,5 m.",
      "Incorreta. 34,5 m é 18+16,5, a soma dos dois primeiros trechos; falta acrescentar o terceiro, de 12,5 m.",
      "Correta. 0,018 km=18 m; 16500 mm=16,5 m; 1250 cm=12,5 m. A soma é 47 m.",
      "Incorreta. 46,5 m resultaria de desprezar os 0,5 m do terceiro trecho, usando 12 m em vez de 12,5 m."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-07",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as medidas às equivalentes: 1. 0,032 km; 2. 0,32 m; 3. 3,2 cm; 4. 3.200 mm. A. 32 m; B. 32 mm; C. 3,2 m; D. 3,2 dm.",
      "options": [
        "1–A; 2–D; 3–B; 4–C",
        "1–A; 2–B; 3–D; 4–C",
        "1–D; 2–A; 3–B; 4–C",
        "1–B; 2–D; 3–A; 4–C"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 1: 32 m; 2: 3,2 dm; 3: 32 mm; 4: 3,2 m.",
        "Incorreta: 0,32 m=320 mm, não 32 mm; 3,2 cm=32 mm.",
        "Incorreta: 0,032 km=32 m; 0,32 m não é 32 m.",
        "Incorreta: Confunde quilômetros e milímetros, e centímetros e metros."
      ],
      "explanation": "1: 32 m; 2: 3,2 dm; 3: 32 mm; 4: 3,2 m.",
      "concept": "Prefixos métricos representam potências de dez.",
      "trap": "Perder posição decimal quando os algarismos coincidem.",
      "examTip": "Converta simbolicamente antes de olhar as alternativas.",
      "newExample": "0,8 dm=8 cm=80 mm.",
      "challenge": "0,056 km em dm?",
      "desafioResposta": "560 dm.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-001-07",
    "optionComments": [
      "Correta. 1: 0,032×1000=32 m (A); 2: 0,32×10=3,2 dm (D); 3: 3,2×10=32 mm (B); 4: 3200/1000=3,2 m (C).",
      "Incorreta. 0,32 m são 320 mm, não 32 mm; 3,2 cm correspondem a 32 mm, não 3,2 dm. A segunda e terceira associações foram trocadas.",
      "Incorreta. 0,032 km equivale a 32 m, não 3,2 dm. 0,32 m equivale a 3,2 dm, não 32 m.",
      "Incorreta. 0,032 km corresponde a 32 m, não 32 mm; 3,2 cm corresponde a 32 mm, não 32 m."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-08",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Um rolo de fita de 0,024 km é cortado em tiras de 45 cm. Sem emendar sobras, obtêm-se ___ tiras inteiras e sobram ___ cm.",
      "options": [
        "54; 30",
        "53; 15",
        "52; 60",
        "53; 0,15"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Arredonda para cima e falta 30 cm, em vez de sobrar.",
        "Correta: 0,024 km=2.400 cm. 2.400=53×45+15. Portanto 53 tiras e 15 cm.",
        "Incorreta: 60 cm permitem cortar mais uma tira.",
        "Incorreta: 0,15 é a sobra em metros, não centímetros."
      ],
      "explanation": "0,024 km=2.400 cm. 2.400=53×45+15. Portanto 53 tiras e 15 cm.",
      "concept": "Divisão euclidiana após conversão de unidade.",
      "trap": "Arredondar o quociente e trocar a unidade do resto.",
      "examTip": "Converta e confira dividendo=divisor×quociente+resto.",
      "newExample": "5 m em tiras de 70 cm: 7 tiras e 10 cm.",
      "challenge": "0,015 km em tiras de 80 cm: quantas e sobra?",
      "desafioResposta": "18 tiras; 60 cm.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-001-08",
    "optionComments": [
      "Incorreta. 54 tiras exigiriam 54×45=2430 cm, excedendo os 2400 cm disponíveis em 30 cm. Não se pode arredondar o quociente para cima.",
      "Correta. 0,024 km=24 m=2400 cm. A divisão euclidiana dá 2400=53×45+15, com resto inferior a 45. São 53 tiras e 15 cm.",
      "Incorreta. 52 tiras consumiriam 2340 cm e deixariam 60 cm, suficientes para mais uma tira de 45 cm; não é o máximo.",
      "Incorreta. 53 tiras estão corretas, mas o resto é 15 cm. 0,15 expressaria a sobra em metros, não na unidade pedida."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-002-04",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-002",
      "topic": "Comprimento, massa, capacidade e volume",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. 2,5 L são 2.500 mL. II. 3.500 cm³ são 3,5 L. III. Qualquer substância de 1 kg ocupa exatamente 1 L, independentemente de sua densidade. Quais são corretas?",
      "options": [
        "I e III, somente",
        "II e III, somente",
        "I e II, somente",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é falsa, pois materiais diferentes têm densidades distintas.",
        "Incorreta: I é verdadeira: 2,5×1000=2500 mL.",
        "Correta: I: multiplicar por 1000. II: 1000 cm³=1 L, logo 3500 cm³=3,5 L. III é falsa, pois a relação entre massa e volume depende da densidade.",
        "Incorreta: III é falsa, de modo que não se podem aceitar as três."
      ],
      "explanation": "I: multiplicar por 1000. II: 1000 cm³=1 L, logo 3500 cm³=3,5 L. III é falsa, pois a relação entre massa e volume depende da densidade.",
      "trap": "Confundir unidades de massa com capacidade e supor densidade universal.",
      "newExample": "A relação V=m/ρ permite calcular volume se massa e densidade forem conhecidas.",
      "challenge": "Converta 0,08 m³ em cm³ e em litros.",
      "concept": "1 L=1 dm³=1000 cm³; 1 m³=1000 L; 1 kg=1000 g; 1 m=100 cm.",
      "examTip": "Não transforme quilograma em litro sem densidade; massa e capacidade são grandezas distintas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-18-002-04",
    "optionComments": [
      "Incorreta. III é falsa: massa e volume se relacionam pela densidade, m=ρV. II também é verdadeira porque 1000 cm³=1 L.",
      "Incorreta. I é verdadeira: 2,5 L=2500 mL. III é falsa, pois 1 kg só ocupa 1 L se a densidade for 1 kg/L.",
      "Correta. I: 2,5×1000=2500 mL. II: 3500 cm³/1000=3,5 L. III: a relação entre massa e volume depende da densidade, portanto falsa.",
      "Incorreta. III invalida a alternativa: substâncias com densidades diferentes ocupam volumes diferentes para a mesma massa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-002-07",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-002",
      "topic": "Comprimento, massa, capacidade e volume",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Uma caixa cúbica de aresta interna 30 cm é preenchida até 2/3 da capacidade por um líquido de densidade 1,1 kg/L. I. A capacidade total é 27 L. II. O volume ocupado é 18.000 cm³. III. A massa do líquido é 18 kg. Quais estão corretas?",
      "options": [
        "I e III, apenas",
        "I e II, apenas",
        "II e III, apenas",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é verdadeira; III ignora densidade.",
        "Correta: Capacidade=30³=27.000 cm³=27 L. Ocupado: 27×2/3=18 L=18.000 cm³. Massa=19,8 kg.",
        "Incorreta: I é verdadeira, pois 30³=27.000 cm³; III é falsa.",
        "Incorreta: Massa=18×1,1=19,8 kg, não 18."
      ],
      "explanation": "Capacidade=30³=27.000 cm³=27 L. Ocupado: 27×2/3=18 L=18.000 cm³. Massa=19,8 kg.",
      "concept": "Volume cúbico, fração ocupada e densidade são etapas distintas.",
      "trap": "Usar a aresta como fator linear ou igualar litros a quilogramas.",
      "examTip": "Calcule volume antes da fração e da massa.",
      "newExample": "Cubo de 20 cm comporta 8 L; metade a 0,8 kg/L tem 3,2 kg.",
      "challenge": "Cubo de 10 cm, cheio a 60%, densidade 2 kg/L: massa?",
      "desafioResposta": "1,2 kg.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-002-07",
    "optionComments": [
      "Incorreta. II é verdadeira: 30³×2/3=18000 cm³. III é falsa, pois 18 L a 1,1 kg/L correspondem a 19,8 kg.",
      "Correta. A capacidade é 30³=27000 cm³=27 L. Dois terços são 18 L=18000 cm³. A massa é 18×1,1=19,8 kg, não 18. Somente I e II.",
      "Incorreta. I é verdadeira: o volume interno do cubo é 27000 cm³=27 L. III é falsa, pois a densidade não é 1 kg/L.",
      "Incorreta. III é falsa: 18 kg seria a massa se a densidade fosse 1 kg/L; com 1,1 kg/L, a massa é 19,8 kg."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-002-08",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-002",
      "topic": "Comprimento, massa, capacidade e volume",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 2,4 kg mais 350 g totalizam 2.750 g. II. 0,015 m³ correspondem a 150 L. III. 960 mL somados a 0,04 L equivalem a 1 dm³.",
      "options": [
        "V, F, V",
        "V, V, V",
        "F, F, V",
        "V, F, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: 2.400+350=2.750 g. II: 0,015×1.000=15 L. III: 40+960=1.000 mL=1 dm³.",
        "Incorreta: 0,015 m³=15 L, não 150.",
        "Incorreta: 2,4 kg=2.400 g; I é verdadeira.",
        "Incorreta: 960+40=1.000 mL=1 L=1 dm³."
      ],
      "explanation": "I: 2.400+350=2.750 g. II: 0,015×1.000=15 L. III: 40+960=1.000 mL=1 dm³.",
      "concept": "Conversões de massa, volume e capacidade usam fatores próprios.",
      "trap": "Confundir escala decimal de volume com comprimento.",
      "examTip": "Memorize 1 m³=1.000 L e 1 dm³=1 L.",
      "newExample": "0,002 m³=2 L=2.000 mL.",
      "challenge": "0,035 m³ mais 250 mL em L?",
      "desafioResposta": "35,25 L.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-002-08",
    "optionComments": [
      "Correta. I: 2400+350=2750 g. II: 0,015×1000=15 L, não 150. III: 960+40=1000 mL=1 L=1 dm³. V,F,V.",
      "Incorreta. II é falsa: 1 m³=1000 L, logo 0,015 m³=15 L; não se pode marcar todas como verdadeiras.",
      "Incorreta. I é verdadeira: 2,4 kg são 2400 g, que somados a 350 g resultam em 2750 g.",
      "Incorreta. III é verdadeira: 0,04 L=40 mL; somados aos 960 mL, perfazem 1000 mL, exatamente 1 dm³."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-003-02",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-003",
      "topic": "Tempo e conversões de unidades",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma reunião dura 2 h 45 min. Qual é a duração em minutos?",
      "options": [
        "145 min",
        "165 min",
        "245 min",
        "175 min"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 145 usa 50 minutos por hora, e não 60.",
        "Correta: 2×60+45=165 minutos; duas horas correspondem a 120 minutos.",
        "Incorreta: 245 é apenas a concatenação dos números 2 e 45.",
        "Incorreta: 175 acrescenta dez minutos indevidos."
      ],
      "explanation": "2×60+45=165 minutos; duas horas correspondem a 120 minutos. A regra utilizada é: 1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Juntar os dígitos da hora e dos minutos em lugar de converter as unidades.",
      "newExample": "1 h 35 min=60+35=95 min. O caso ilustra: 1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
      "challenge": "Transforme 3 h 12 min em minutos.",
      "concept": "1 hora=60 minutos; 1 minuto=60 segundos; 1 dia=24 horas. Frações de hora têm base 60.",
      "examTip": "Nunca transforme 45 minutos em 0,45 h: 45 min=0,75 h.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-18-003-02",
    "optionComments": [
      "Incorreta. 145 minutos equivalem a duas horas e 25 minutos, pois 145−120=25. A reunião dura 45 minutos além das duas horas.",
      "Correta. Duas horas têm 2×60=120 minutos. Acrescentando os 45 minutos, obtêm-se 165 minutos.",
      "Incorreta. 245 concatena os valores de horas e minutos, sem converter as horas pela relação 1 h=60 min.",
      "Incorreta. 175 minutos correspondem a 2 h 55 min, dez minutos a mais que o intervalo informado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-003-07",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-003",
      "topic": "Tempo e conversões de unidades",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Em uma planilha, o tempo de três atividades é registrado como 1,25 h, 38 min e 1.440 s. A duração conjunta é ___ min, e o saldo de uma janela de 3h é ___ min.",
      "options": [
        "147; 33",
        "151; 29",
        "137; 63",
        "137; 43"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Lê 1,25 h como 1h25, somando 85+38+24=147.",
        "Incorreta: Trata 1.440 s como 38 min em vez de 24.",
        "Incorreta: Usa 200 min como duração de 3 h.",
        "Correta: 1,25 h=75 min; 1.440 s=24 min; total 75+38+24=137. Janela de 180 min deixa 43."
      ],
      "explanation": "1,25 h=75 min; 1.440 s=24 min; total 75+38+24=137. Janela de 180 min deixa 43.",
      "concept": "Conversão sexagesimal e subtração de tempo.",
      "trap": "Usar base 100 para minutos.",
      "examTip": "Transforme cada período antes de somar.",
      "newExample": "0,5 h+720 s=30+12=42 min.",
      "challenge": "Janela 2 h; uso 0,8 h e 1.200 s: saldo?",
      "desafioResposta": "52 min.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-003-07",
    "optionComments": [
      "Incorreta. 147 resulta de interpretar 1,25 h como 1 h 25 min. Na notação decimal, 0,25 h=15 min, portanto a primeira duração é 75 min.",
      "Incorreta. 151 implicaria 38 minutos para os 1440 segundos; a conversão correta é 1440/60=24 min.",
      "Incorreta. 137 é a duração total correta, mas o saldo 63 usa uma janela de 200 minutos; três horas correspondem a 180 minutos.",
      "Correta. 1,25×60=75 min e 1440/60=24 min. Somando 75+38+24=137 min; da janela de 180 min restam 43 min."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT071_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut071(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-071 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-071 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-071 contém IDs órfãos');return result;}
