// AUT-068: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-04-005-07",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma sala realiza revisões a cada 15 dias e outra a cada 20 dias; ambas começaram hoje. Durante os próximos 180 dias, inclusive, serão feitas revisões ordinárias, contando uma única revisão quando coincidirem. Quantas datas de revisão haverá, sem contar hoje?",
      "options": [
        "21",
        "18",
        "15",
        "3"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Soma 12+9 sem retirar coincidências.",
        "Correta: Há 180/15=12 datas e 180/20=9 datas. MMC=60: três coincidências. União=12+9−3=18.",
        "Incorreta: Subtrai cada coincidência duas vezes.",
        "Incorreta: Conta apenas as coincidências."
      ],
      "explanation": "Há 180/15=12 datas e 180/20=9 datas. MMC=60: três coincidências. União=12+9−3=18.",
      "concept": "Inclusão-exclusão aplicada a ciclos.",
      "trap": "Contar uma data conjunta em dobro.",
      "examTip": "Conte A, B e A∩B separadamente.",
      "newExample": "Ciclos 4 e 6 em 24 dias: 6+4−2=8 datas.",
      "challenge": "Ciclos 9 e 12 em 72 dias: quantas datas distintas?",
      "desafioResposta": "8+6−2=12.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-005-07",
    "optionComments": [
      "Incorreta. 21 soma as 12 datas da primeira sala e as 9 da segunda, mas conta duas vezes os dias 60, 120 e 180, comuns aos dois calendários.",
      "Correta. A primeira sala tem 180/15=12 datas; a segunda, 180/20=9. O MMC é 60, portanto há 3 coincidências. Pela inclusão-exclusão, 12+9−3=18 datas.",
      "Incorreta. 15 resulta de retirar duas vezes cada uma das três coincidências, quando a união deve retirar apenas uma das duas contagens de cada data comum.",
      "Incorreta. 3 é apenas o número de coincidências (60, 120 e 180); as revisões que ocorrem em apenas uma sala também entram no total."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-005-08",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um centro recebe lotes a cada 18 dias e a cada 24 dias, simultaneamente no dia zero. Quando coincidem, recebe 126 e 168 fichas e as divide em kits idênticos mistos, sem sobra. Julgue: I. A próxima coincidência é no dia 72. II. Nessa data podem ser formados no máximo 42 kits. III. Cada kit máximo contém 3 fichas no total.",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: MDC(126,168)=42; cada kit contém 3+4 fichas.",
        "Incorreta: MMC(18,24)=72.",
        "Correta: MMC(18,24)=72, pois 18=2×3² e 24=2³×3. MDC(126,168)=42. Cada kit contém 126/42+168/42=3+4=7 fichas.",
        "Incorreta: 3 é apenas a quantidade do primeiro lote por kit."
      ],
      "explanation": "MMC(18,24)=72, pois 18=2×3² e 24=2³×3. MDC(126,168)=42. Cada kit contém 126/42+168/42=3+4=7 fichas.",
      "concept": "MMC para sincronizar; MDC para maximizar grupos.",
      "trap": "Aplicar o mesmo operador a problemas distintos e ignorar uma categoria.",
      "examTip": "Separe a pergunta temporal da pergunta de repartição.",
      "newExample": "Ciclos 6 e 10 coincidem em 30; lotes 36 e 48 formam 12 kits com 7 fichas.",
      "challenge": "Ciclos 8 e 12, lotes 50 e 75: quando e quantos kits máximos?",
      "desafioResposta": "Dia 24; 25 kits de 5 fichas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-005-08",
    "optionComments": [
      "Incorreta. II é verdadeira: MDC(126,168)=42. III é falsa, pois cada kit tem 126/42+168/42=3+4=7 fichas, e não 3.",
      "Incorreta. I é verdadeira: 18=2×3² e 24=2³×3, de modo que MMC=72 dias. II é verdadeira e III falsa.",
      "Correta. MMC(18,24)=72; MDC(126,168)=42. Os 42 kits máximos têm 3 fichas do primeiro lote e 4 do segundo, total 7. Sequência V,V,F.",
      "Incorreta. III é falsa: 3 é somente a parcela de 126 fichas dividida por 42; devem ser somadas as 4 fichas por kit provenientes do segundo lote."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-02",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Julgue: I. Dois ângulos complementares somam 90°. II. Dois suplementares somam 180°. III. Ângulos opostos pelo vértice têm mesma medida. Qual a sequência?",
      "options": [
        "V, V, F",
        "V, F, V",
        "V, V, V",
        "F, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é verdadeira: opostos pelo vértice são congruentes.",
        "Incorreta: II é verdadeira: suplementares somam 180°.",
        "Correta: As três propriedades são corretas: 90°, 180° e congruência dos opostos pelo vértice.",
        "Incorreta: I é verdadeira: complementares somam 90°."
      ],
      "explanation": "As três propriedades são corretas: 90°, 180° e congruência dos opostos pelo vértice.",
      "trap": "Confundir complementar (90°) com suplementar (180°).",
      "newExample": "Se o ângulo vale 35°, seu complemento é 55° e seu suplemento é 145°.",
      "challenge": "Explique por que um ângulo obtuso não pode ter complemento positivo.",
      "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
      "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-001-02",
    "optionComments": [
      "Incorreta. III é verdadeira: ângulos opostos pelo vértice são congruentes, pois cada um é suplementar ao mesmo ângulo adjacente.",
      "Incorreta. II é verdadeira por definição: ângulos suplementares têm soma 180°, mesmo que não sejam adjacentes.",
      "Correta. Complementares somam 90°; suplementares somam 180°; opostos pelo vértice têm medidas iguais. As três proposições são verdadeiras.",
      "Incorreta. I é verdadeira por definição: dois ângulos são complementares quando suas medidas somam 90°."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-03",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Duas ruas paralelas são cruzadas por uma transversal. Dois ângulos colaterais internos medem (3x+10)° e (2x+20)°. Quanto vale x?",
      "options": [
        "26",
        "30",
        "28",
        "32"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: x=26 produz soma angular 160°, diferente de 180°.",
        "Correta: Colaterais internos em paralelas são suplementares: 3x+10+2x+20=180, 5x=150, x=30.",
        "Incorreta: x=28 gera soma angular 170°, diferente de 180°.",
        "Incorreta: x=32 gera soma angular 190°, não suplementar."
      ],
      "explanation": "Colaterais internos em paralelas são suplementares: 3x+10+2x+20=180, 5x=150, x=30.",
      "trap": "Tomar colaterais internos como ângulos iguais em vez de suplementares.",
      "newExample": "Se os dois ângulos são 4x e 2x+30, então 6x+30=180 e x=25.",
      "challenge": "Calcule as medidas dos dois ângulos para x=30.",
      "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
      "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-001-03",
    "optionComments": [
      "Incorreta. Com x=26, os ângulos medem 88° e 72°, soma 160°. Colaterais internos de paralelas devem somar 180°.",
      "Correta. Colaterais internos em paralelas são suplementares: (3x+10)+(2x+20)=180, logo 5x=150 e x=30. As medidas são 100° e 80°.",
      "Incorreta. Com x=28, as medidas são 94° e 76°, soma 170°; faltam 10° para satisfazer o paralelismo.",
      "Incorreta. Com x=32, os ângulos medem 106° e 84°, soma 190°, excedendo o total suplementar."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-04-V2",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Duas retas paralelas são cortadas por uma transversal. Um ângulo interno agudo mede 58°. I. Seu alterno interno mede 58°. II. Seu adjacente linear mede 122°. III. Seu complemento mede 32°. Assinale quais afirmações são verdadeiras.",
      "options": [
        "Apenas I e II",
        "Apenas I e III",
        "I, II e III",
        "Apenas II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III também é verdadeira porque 58+32=90.",
        "Incorreta: II também é verdadeira porque 58+122=180.",
        "Correta: Alterno interno=58°, suplementar=180−58=122° e complemento=90−58=32°; as três proposições valem.",
        "Incorreta: I também é verdadeira por paralelismo."
      ],
      "explanation": "Alterno interno=58°, suplementar=180−58=122° e complemento=90−58=32°; as três proposições valem.",
      "trap": "Confundir pares geométricos com operações diferentes entre 90° e 180°.",
      "newExample": "Para ângulo de 40°, suplemento 140° e complemento 50°.",
      "challenge": "Que aconteceria com o complemento se o ângulo fosse obtuso?",
      "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
      "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-MAT-19-001-04"
    },
    "id": "Q-MAT-19-001-04-V2",
    "optionComments": [
      "Incorreta. III também é verdadeira: o complemento é 90°−58°=32°. Excluir III elimina uma propriedade válida.",
      "Incorreta. II também é verdadeira: ângulos de um par linear somam 180°, logo o adjacente mede 122°.",
      "Correta. O alterno interno tem a mesma medida, 58°, pelo paralelismo; o adjacente linear mede 180−58=122° e o complemento 90−58=32°. I, II e III são verdadeiras.",
      "Incorreta. I também é verdadeira: ângulos alternos internos determinados por uma transversal em duas paralelas têm medidas iguais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-08",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Duas retas paralelas são cortadas por uma transversal. Dois ângulos colaterais internos são (5x−15)° e (2x+20)°. O valor de x é ___ e o maior ângulo mede ___.",
      "options": [
        "25; 70°",
        "25; 110°",
        "15; 60°",
        "26; 115°"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 70° é o menor ângulo.",
        "Correta: 5x−15+2x+20=180; 7x=175; x=25. Medidas 110° e 70°.",
        "Incorreta: Com x=15, as medidas são 60° e 50°, que somam 110°, não 180°.",
        "Incorreta: Arredonda ou soma incorretamente os termos constantes; os ângulos somariam 187°."
      ],
      "explanation": "5x−15+2x+20=180; 7x=175; x=25. Medidas 110° e 70°.",
      "concept": "Colaterais internos são suplementares, não necessariamente iguais.",
      "trap": "Aplicar relação de congruência onde a relação é de soma.",
      "examTip": "Faça a soma final como teste.",
      "newExample": "Colaterais x e 3x medem 45° e 135°.",
      "challenge": "Colaterais (4x+10)° e (x+20)°: maior?",
      "desafioResposta": "x=30, maior 130°.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-001-08",
    "optionComments": [
      "Incorreta. x=25 resolve 7x+5=180, mas 2×25+20=70° é o menor ângulo; 5×25−15=110° é o maior.",
      "Correta. A soma dos colaterais internos é 180°: 7x+5=180, x=25. Os ângulos são 110° e 70°, portanto o maior mede 110°.",
      "Incorreta. Com x=15, os ângulos são 60° e 50°, soma 110°, não 180°. Não satisfaz a condição geométrica.",
      "Incorreta. Com x=26, as medidas são 115° e 72°, total 187°. A maior medida é coerente com esse x, mas o x não satisfaz a suplementaridade."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-02",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Dois ângulos internos de um triângulo medem 45° e 65°. Qual é o terceiro ângulo?",
      "options": [
        "60°",
        "65°",
        "70°",
        "80°"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 60° somado a 45° e 65° dá apenas 170°.",
        "Incorreta: 65° não completa a soma de 180°, mas gera 175°.",
        "Correta: A soma interna é 180°: 180−45−65=70°.",
        "Incorreta: 80° geraria total de 190°, acima de 180°."
      ],
      "explanation": "A soma dos três ângulos internos de qualquer triângulo plano é 180°. Subtraindo os dois conhecidos, o terceiro vale 180° − (45° + 65°) = 180° − 110° = 70°. Não se deve confundir a soma interna com a medida de um ângulo externo.",
      "trap": "Achar que a soma interna vale 360° como a de um quadrilátero.",
      "newExample": "Se dois ângulos medem 40° e 80°, o terceiro é 60°.",
      "challenge": "Classifique um triângulo cujos ângulos são 45°, 65° e 70°.",
      "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
      "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-002-02",
    "optionComments": [
      "Incorreta. 45+65+60=170°; um triângulo plano deve ter soma interna de 180°, então faltam 10°.",
      "Incorreta. 45+65+65=175°, abaixo de 180°. Não há condição que force os dois últimos ângulos a serem iguais.",
      "Correta. O terceiro ângulo mede 180°−45°−65°=70°, completando exatamente a soma dos três ângulos internos.",
      "Incorreta. 45+65+80=190°, ultrapassando em 10° a soma interna de um triângulo plano."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-04",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma estrutura triangular tem ângulos internos x°, (2x+10)° e (3x−10)°. Qual o maior ângulo interno?",
      "options": [
        "80°",
        "90°",
        "70°",
        "100°"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A soma é x+2x+10+3x−10=6x=180, logo x=30; ângulos 30°,70°,80°.",
        "Incorreta: 90° surgiria de adotar um x maior que 30.",
        "Incorreta: 70° é o segundo ângulo, não o maior.",
        "Incorreta: 100° não resulta de x=30 na expressão 3x−10."
      ],
      "explanation": "A soma é x+2x+10+3x−10=6x=180, logo x=30; ângulos 30°,70°,80°.",
      "trap": "Resolver a equação mas não identificar qual expressão é a maior.",
      "newExample": "Se ângulos são x, x+20 e x+40, então x=40 e o maior vale 80°.",
      "challenge": "Classifique pelos ângulos o triângulo 30°,70°,80°.",
      "concept": "Num triângulo euclidiano, A+B+C=180° e cada lado é menor que a soma dos outros dois.",
      "examTip": "Use desigualdade triangular estrita; se a soma de dois lados for igual ao terceiro, não existe triângulo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-002-04",
    "optionComments": [
      "Correta. A soma interna dá x+(2x+10)+(3x−10)=180, ou 6x=180 e x=30. As medidas são 30°, 70° e 80°, sendo 80° a maior.",
      "Incorreta. 90° não aparece entre as medidas obtidas com x=30. Tornar 3x−10 igual a 90 exigiria x=100/3, que viola a soma interna.",
      "Incorreta. 70° é a medida de 2x+10 com x=30, mas 3x−10=80° é maior.",
      "Incorreta. 100° não é nenhuma das três medidas quando x=30; impor esse valor ao maior ângulo faria a soma ultrapassar 180°."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-06",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma armação triangular precisará ter perímetro 36 cm. Dois lados medem x e x+4 cm, e o terceiro mede 14 cm. Quais são as medidas e a classificação quanto aos lados?",
      "options": [
        "11, 15 e 14 cm; escaleno",
        "11, 11 e 14 cm; isósceles",
        "8, 12 e 14 cm; escaleno",
        "9, 13 e 14 cm; escaleno"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O perímetro seria 40 cm.",
        "Incorreta: O perímetro é 36, mas a diferença de 4 entre os lados não é respeitada.",
        "Incorreta: As medidas respeitam a diferença, mas o total seria 34 cm.",
        "Correta: x+x+4+14=36, 2x=18, x=9. Lados 9,13,14: 9+13>14, todos diferentes, escaleno."
      ],
      "explanation": "x+x+4+14=36, 2x=18, x=9. Lados 9,13,14: 9+13>14, todos diferentes, escaleno.",
      "concept": "Perímetro, desigualdade triangular e classificação por lados.",
      "trap": "Satisfazer somente a soma ou apenas a diferença.",
      "examTip": "Substitua as medidas e verifique o maior lado.",
      "newExample": "Perímetro 24, lados x,x+2,10: 6,8,10, escaleno.",
      "challenge": "Perímetro 30, lados iguais e base 12: lados?",
      "desafioResposta": "9,9,12; isósceles.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-002-06",
    "optionComments": [
      "Incorreta. 11+15+14=40 cm. Embora os dois primeiros lados difiram por 4 cm, o perímetro excede os 36 cm.",
      "Incorreta. 11+11+14=36, mas os lados indicados por x e x+4 precisam diferir por 4 cm, não ser iguais.",
      "Incorreta. 8+12+14=34 cm; a diferença de 4 cm é respeitada, mas faltam 2 cm no perímetro.",
      "Correta. x+(x+4)+14=36, logo x=9. Os lados 9,13,14 satisfazem 9+13>14 e são todos distintos: triângulo escaleno."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-07",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um triângulo tem ângulos internos A, B e C. O ângulo externo adjacente a C mede 124°, e A mede 30° a mais que B. Julgue: I. C=56°. II. A=77° e B=47°. III. O triângulo é obtusângulo.",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A+B=124 e A−B=30, logo 77 e 47; nenhum ângulo excede 90.",
        "Correta: C=180−124=56°. A+B=124°, A−B=30°; somando, 2A=154→A=77, B=47. Todos menores que 90°.",
        "Incorreta: O ângulo externo e C somam 180°, logo C=56.",
        "Incorreta: Todos os ângulos são agudos; III é falsa."
      ],
      "explanation": "C=180−124=56°. A+B=124°, A−B=30°; somando, 2A=154→A=77, B=47. Todos menores que 90°.",
      "concept": "Ângulo externo é a soma dos internos não adjacentes.",
      "trap": "Classificar pelo ângulo externo obtuso.",
      "examTip": "Classifique somente pelos internos.",
      "newExample": "Externo 140°, internos remotos 65° e 75°, terceiro 40°: acutângulo.",
      "challenge": "Externo 110°, um remoto 20°: outros internos?",
      "desafioResposta": "90° e 70°.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-002-07",
    "optionComments": [
      "Incorreta. II é verdadeira, pois A+B=124 e A−B=30 dão A=77°, B=47°; III é falsa porque nenhum ângulo supera 90°.",
      "Correta. C=180−124=56°. A+B=124 e A−B=30 implicam A=77°, B=47°. Todos são menores que 90°, então o triângulo é acutângulo: V,V,F.",
      "Incorreta. I é verdadeira: o externo e C formam par linear, portanto 124+C=180 e C=56°.",
      "Incorreta. III é falsa: os ângulos 77°, 47° e 56° são todos agudos, o que impede a classificação como obtusângulo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-08",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Duas hastes medem 7 cm e 12 cm. A terceira deve ter comprimento inteiro, e o triângulo formado deve ser não degenerado e ter perímetro estritamente menor que 33 cm. Quantos comprimentos inteiros diferentes são possíveis para a terceira haste?",
      "options": [
        "8",
        "9",
        "13",
        "7"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Pela desigualdade triangular, 5<x<19. Pelo perímetro, 19+x<33, então x<14. Inteiros de 6 a 13, total 8.",
        "Incorreta: Inclui 14 cm, cujo perímetro é exatamente 33.",
        "Incorreta: Conta todos de 6 a 18 cm e ignora a condição do perímetro.",
        "Incorreta: Exclui indevidamente 6 ou 13, que satisfazem ambas as condições."
      ],
      "explanation": "Pela desigualdade triangular, 5<x<19. Pelo perímetro, 19+x<33, então x<14. Inteiros de 6 a 13, total 8.",
      "concept": "O terceiro lado deve exceder a diferença e ser menor que a soma dos outros.",
      "trap": "Incluir extremos de desigualdades estritas.",
      "examTip": "Interseccione todas as restrições antes de contar.",
      "newExample": "Lados 4 e 7, perímetro inferior a 20: x=4,5,6,7,8 (5 valores).",
      "challenge": "Lados 5 e 9, perímetro ≤25: quantos inteiros possíveis?",
      "desafioResposta": "x=5 a 11, 7 valores.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-002-08",
    "optionComments": [
      "Correta. A desigualdade triangular exige 12−7<x<12+7, isto é, 5<x<19. O perímetro exige 19+x<33, ou x<14. Os inteiros 6 a 13 totalizam 8.",
      "Incorreta. 9 inclui indevidamente x=14, pois 7+12+14=33 e a condição é estritamente menor que 33.",
      "Incorreta. 13 conta os inteiros 6 a 18 permitidos apenas pela desigualdade triangular; x de 14 a 18 viola o limite de perímetro.",
      "Incorreta. 7 deixa de contar um dos extremos válidos: x=6 e x=13 satisfazem tanto a desigualdade triangular quanto o perímetro estrito."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-003-05",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-003",
      "topic": "Congruência e semelhança básicas",
      "type": "ce",
      "difficulty": "media",
      "stem": "Dois triângulos possuem dois lados correspondentes congruentes e o ângulo compreendido por eles também congruente. Logo, são congruentes.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O caso LAL fixa a forma e o tamanho: os dois lados e o ângulo entre eles determinam o terceiro lado.",
        "Incorreta: O critério lado-ângulo-lado determina a congruência."
      ],
      "explanation": "O caso LAL fixa a forma e o tamanho: os dois lados e o ângulo entre eles determinam o terceiro lado.",
      "concept": "Congruência significa correspondência de forma e tamanho.",
      "trap": "Confundir o ângulo compreendido com um ângulo qualquer.",
      "examTip": "Localize o ângulo entre os lados dados.",
      "newExample": "Lados 4 e 6 com ângulo incluído 60° determinam triângulos congruentes.",
      "challenge": "Três ângulos correspondentes iguais garantem congruência?",
      "desafioResposta": "Não; garantem semelhança.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-003-05",
    "optionComments": [
      "Correta. O critério LAL (lado-ângulo-lado) garante congruência: duas medidas de lados e o ângulo compreendido fixam o terceiro lado pela lei dos cossenos e determinam forma e tamanho.",
      "Incorreta. A afirmação não é falsa: o ângulo é o compreendido entre os lados, precisamente a hipótese do critério LAL, suficiente para congruência."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-003-07",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-003",
      "topic": "Congruência e semelhança básicas",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe os dados suficientes à conclusão mais forte que garantem para dois triângulos não degenerados: 1. Três lados correspondentes de mesmas medidas. 2. Dois ângulos correspondentes iguais, sem dados de lados. 3. Um lado correspondente igual, apenas. A. Semelhança, mas não necessariamente congruência. B. Congruência. C. Nem semelhança nem congruência garantidas.",
      "options": [
        "1–A; 2–B; 3–C",
        "1–B; 2–C; 3–A",
        "1–C; 2–A; 3–B",
        "1–B; 2–A; 3–C"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: LLL garante congruência; AA garante somente semelhança.",
        "Incorreta: Dois ângulos fixam o terceiro; um lado isolado não fixa forma.",
        "Incorreta: Três lados iguais determinam o triângulo; um lado não basta.",
        "Correta: 1: LLL determina forma e tamanho. 2: AA fixa os três ângulos, mas admite escala diferente. 3: somente um lado não fixa os outros lados nem os ângulos."
      ],
      "explanation": "1: LLL determina forma e tamanho. 2: AA fixa os três ângulos, mas admite escala diferente. 3: somente um lado não fixa os outros lados nem os ângulos.",
      "concept": "Critérios de congruência e de semelhança.",
      "trap": "Confundir igualdade de um lado com igualdade de escala e forma.",
      "examTip": "Procure a condição geométrica mínima que determina a conclusão.",
      "newExample": "Triângulos 3-4-5 e 6-8-10 são semelhantes, não congruentes.",
      "challenge": "Lados proporcionais 4,6,8 e 6,9,12: razão linear maior/menor?",
      "desafioResposta": "3/2; semelhantes pelo caso LLL proporcional.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-003-07",
    "optionComments": [
      "Incorreta. 1 deve ser B, porque três lados correspondentes iguais garantem congruência (LLL). 2 deve ser A, pois dois ângulos iguais garantem semelhança, mas admitem escalas distintas.",
      "Incorreta. 2 deve ser A: dois ângulos fixam também o terceiro e garantem semelhança. 3 deve ser C, pois um lado isolado não determina forma nem tamanho completo.",
      "Incorreta. 1 garante congruência pelo critério LLL, portanto não pode ser C. 3 não garante congruência: outros lados e ângulos podem variar.",
      "Correta. 1–B: LLL fixa forma e tamanho; 2–A: AA fixa ângulos e proporções, não necessariamente a escala; 3–C: um único lado não fixa os demais elementos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-004-02",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-004",
      "topic": "Teorema de Pitágoras",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um triângulo retângulo possui hipotenusa 13 cm e um cateto 5 cm. Qual a medida do outro cateto?",
      "options": [
        "8 cm",
        "10 cm",
        "12 cm",
        "18 cm"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 8 é a diferença 13−5, sem elevar ao quadrado.",
        "Incorreta: 10 não satisfaz 5²+10²=13².",
        "Correta: O cateto vale √(13²−5²)=√(169−25)=√144=12 cm.",
        "Incorreta: 18 é soma de hipotenusa e cateto, incompatível com o maior lado."
      ],
      "explanation": "O cateto vale √(13²−5²)=√(169−25)=√144=12 cm. A regra utilizada é: Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Somar ou subtrair diretamente os comprimentos em Pitágoras.",
      "newExample": "Com hipotenusa 10 e cateto 6, o outro cateto é 8.",
      "challenge": "Qual seria a hipotenusa de um triângulo de catetos 12 e 16?",
      "concept": "Em triângulo retângulo, hipotenusa²=cateto₁²+cateto₂²; a hipotenusa é o maior lado.",
      "examTip": "Identifique primeiro o ângulo reto e o maior lado; nunca use Pitágoras indiscriminadamente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-004-02",
    "optionComments": [
      "Incorreta. 8 é a diferença 13−5, mas Pitágoras envolve quadrados. Com catetos 5 e 8, a hipotenusa seria √89, não 13.",
      "Incorreta. 5²+10²=125, diferente de 13²=169; o cateto de 10 cm não satisfaz Pitágoras.",
      "Correta. O outro cateto é √(13²−5²)=√(169−25)=√144=12 cm. A raiz positiva corresponde ao comprimento.",
      "Incorreta. 18 é a soma 13+5; um cateto não pode superar a hipotenusa e 5²+18² não equivale a 169."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-004-06",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-004",
      "topic": "Teorema de Pitágoras",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma equipe instalará um cabo esticado entre dois pontos a 4 m e 13 m de altura em relação ao mesmo piso horizontal, em postes verticais separados por 12 m. Para fixação, é necessário acrescentar 0,75 m em cada extremidade. Quantos metros de cabo são necessários no total?",
      "options": [
        "15 m",
        "16,5 m",
        "15,75 m",
        "22,5 m"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Calcula só o segmento esticado, sem as duas sobras.",
        "Correta: Diferença vertical=13−4=9 m; distância horizontal=12 m. Hipotenusa=√(81+144)=15 m. Total=15+2×0,75=16,5 m.",
        "Incorreta: Acrescenta a margem de somente uma extremidade.",
        "Incorreta: Soma os catetos 9+12 em vez de calcular a hipotenusa, e acrescenta 1,5."
      ],
      "explanation": "Diferença vertical=13−4=9 m; distância horizontal=12 m. Hipotenusa=√(81+144)=15 m. Total=15+2×0,75=16,5 m.",
      "concept": "Pitágoras aplica-se aos deslocamentos perpendiculares.",
      "trap": "Usar alturas absolutas ou soma dos catetos.",
      "examTip": "Desenhe o triângulo entre os pontos de fixação.",
      "newExample": "Postes a 2 e 8 m, separados por 8 m: distância √(6²+8²)=10 m.",
      "challenge": "Pontos a 3 e 8 m, separados por 12 m; mais 0,5 m em cada ponta?",
      "desafioResposta": "14 m.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05",
      "imagens": [
        {
          "src": "assets/questoes-autorais/g05/cabo-entre-postes.png",
          "alt": "Dois postes com pontos de fixação a 4 e 13 metros de altura, separados horizontalmente por 12 metros, unidos pelo cabo.",
          "obrigatoria": false,
          "legenda": "Esquema autoral, sem escala obrigatória."
        }
      ]
    },
    "id": "Q-MAT-19-004-06",
    "optionComments": [
      "Incorreta. 15 m é apenas o trecho esticado: √(9²+12²)=15. Faltam as duas margens de fixação de 0,75 m.",
      "Correta. A diferença vertical é 13−4=9 m e a distância horizontal é 12 m. Pitágoras dá √225=15 m; somam-se 1,5 m de fixação, totalizando 16,5 m.",
      "Incorreta. 15,75 m acrescenta apenas uma margem de 0,75 m ao trecho de 15 m; há duas extremidades.",
      "Incorreta. 22,5 m soma os catetos 9+12 em vez de calcular a distância reta de 15 m, além de acrescentar as duas margens."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT068_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut068(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-068 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-068 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-068 contém IDs órfãos');return result;}
