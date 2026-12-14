// AUT-069: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-19-004-07",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-004",
      "topic": "Teorema de Pitágoras",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Em um triângulo retângulo, a hipotenusa mede 25 cm, e a diferença entre os catetos é 5 cm. O menor cateto mede ___ cm e o perímetro mede ___ cm.",
      "options": [
        "15; 40",
        "20; 60",
        "15; 60",
        "10; 50"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Soma hipotenusa e apenas o menor cateto.",
        "Incorreta: 20 é o maior cateto.",
        "Correta: Se catetos x e x+5: x²+(x+5)²=625. 2x²+10x−600=0, ou (x−15)(x+20)=0. x=15 por positividade; outro=20; perímetro=60.",
        "Incorreta: 10 e 15 não satisfazem 10²+15²=25²."
      ],
      "explanation": "Se catetos x e x+5: x²+(x+5)²=625. 2x²+10x−600=0, ou (x−15)(x+20)=0. x=15 por positividade; outro=20; perímetro=60.",
      "concept": "Pitágoras pode formar equação do segundo grau; medidas são positivas.",
      "trap": "Omitir a segunda parte ou aceitar raiz negativa.",
      "examTip": "Teste a solução nos dois dados originais.",
      "newExample": "Catetos diferem 2, hipotenusa 10: 6 e 8, perímetro 24.",
      "challenge": "Hipotenusa 17, catetos diferem 7: menor?",
      "desafioResposta": "8 cm, pois 8²+15²=289.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-004-07",
    "optionComments": [
      "Incorreta. 15 é o menor cateto, mas 40 soma apenas 15+25, omitindo o segundo cateto de 20 cm.",
      "Incorreta. 60 é o perímetro correto, porém 20 é o maior cateto; o menor é 15 cm.",
      "Correta. Se x é o menor cateto, x²+(x+5)²=625, ou (x−15)(x+20)=0. A raiz positiva é 15, o outro cateto é 20 e o perímetro 15+20+25=60.",
      "Incorreta. Catetos 10 e 15 dariam hipotenusa √325, não 25; o perímetro 50 não corresponde ao triângulo exigido."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-004-08",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-004",
      "topic": "Teorema de Pitágoras",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Em um terreno plano, a pessoa parte de P, percorre 9 m para leste e 12 m para norte até Q. Depois, percorre 5 m para leste até R. Julgue: I. A distância em linha reta de P a Q é 15 m. II. A distância em linha reta de P a R é √340 m. III. O percurso realizado de P a R mede 20 m.",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, V",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O deslocamento total é (14,12) e a distância percorrida é 26 m.",
        "Incorreta: 9²+12²=225, portanto I é verdadeira.",
        "Incorreta: Percurso realizado=9+12+5=26 m; não 20.",
        "Correta: PQ=√(9²+12²)=15. PR=√((9+5)²+12²)=√340. Caminho efetivo=26 m."
      ],
      "explanation": "PQ=√(9²+12²)=15. PR=√((9+5)²+12²)=√340. Caminho efetivo=26 m.",
      "concept": "Distância direta e comprimento do caminho podem ser diferentes.",
      "trap": "Somar hipotenusa com o último trecho como se fosse percurso realizado.",
      "examTip": "Decomponha o deslocamento horizontal e vertical.",
      "newExample": "4 m leste, 3 m norte: trajeto 7 m, distância 5 m.",
      "challenge": "6 m leste, 8 m norte e 6 m oeste: distância direta e trajeto?",
      "desafioResposta": "8 m; 20 m.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-004-08",
    "optionComments": [
      "Incorreta. II é verdadeira: os deslocamentos acumulados são 14 m a leste e 12 m ao norte, dando √340. III é falsa: o caminho soma 26 m.",
      "Incorreta. I é verdadeira: os deslocamentos ortogonais de 9 e 12 m dão √(81+144)=15 m de distância reta.",
      "Incorreta. III é falsa: a distância percorrida soma os segmentos 9+12+5=26 m; não se confunde com a distância reta.",
      "Correta. PQ=√(9²+12²)=15; PR=√(14²+12²)=√340; o percurso efetivo é 9+12+5=26. Sequência V,V,F."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-005-07",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-005",
      "topic": "Perímetros, diagonais e problemas geométricos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Uma sala retangular tem diagonal de 13 m e largura de 5 m. Associe 1. Comprimento; 2. Perímetro; 3. Área; 4. Semiperímetro. A. 60 m²; B. 12 m; C. 17 m; D. 34 m.",
      "options": [
        "1–B; 2–C; 3–A; 4–D",
        "1–B; 2–D; 3–A; 4–C",
        "1–C; 2–D; 3–A; 4–B",
        "1–B; 2–D; 3–C; 4–A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 17 m é semiperímetro; o perímetro é 34 m.",
        "Correta: Comprimento=√(13²−5²)=12 m; perímetro=2(12+5)=34 m; área=12×5=60 m²; semiperímetro=17 m.",
        "Incorreta: O comprimento é √(169−25)=12; semiperímetro=17.",
        "Incorreta: Área=12×5=60 m², não 17 m; 60 m² não é semiperímetro."
      ],
      "explanation": "Comprimento=√(13²−5²)=12 m; perímetro=2(12+5)=34 m; área=12×5=60 m²; semiperímetro=17 m.",
      "concept": "Use Pitágoras para obter a dimensão faltante; perímetro e área são medidas diferentes.",
      "trap": "Confundir semiperímetro com perímetro e unidade quadrada com linear.",
      "examTip": "Calcule as quatro grandezas separadamente.",
      "newExample": "Retângulo 6 por 8: diagonal 10, perímetro 28, área 48.",
      "challenge": "Diagonal 10 e largura 6: semiperímetro?",
      "desafioResposta": "14 m.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-005-07",
    "optionComments": [
      "Incorreta. 17 m é a soma comprimento+largura, portanto semiperímetro; o perímetro completo é 2×17=34 m.",
      "Correta. Comprimento=√(13²−5²)=12 m; perímetro=2(12+5)=34 m; área=12×5=60 m²; semiperímetro=17 m. Associação 1–B,2–D,3–A,4–C.",
      "Incorreta. O comprimento é 12 m, não 17 m; 17 m é o semiperímetro, não 12 m. A alternativa troca as associações 1 e 4.",
      "Incorreta. Área é produto das dimensões, 60 m², não 17 m. O semiperímetro é 17 m, uma medida linear, não 60 m²."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-005-08",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-005",
      "topic": "Perímetros, diagonais e problemas geométricos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma placa quadrada de lado 18 cm recebe um corte reto unindo os pontos médios de dois lados adjacentes; descarta-se o pequeno triângulo do canto. Qual é o perímetro da figura que resta?",
      "options": [
        "72+9√2 cm",
        "54 cm",
        "54+9√2 cm",
        "63+9√2 cm"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Acrescenta a nova diagonal sem retirar os dois segmentos de 9.",
        "Incorreta: Retira dois segmentos, mas omite o contorno criado pelo corte.",
        "Correta: Os segmentos removidos somam 18 cm. O corte é hipotenusa de catetos 9 e 9, mede 9√2. Novo perímetro=72−18+9√2=54+9√2.",
        "Incorreta: Retira apenas um dos segmentos de 9 cm."
      ],
      "explanation": "Os segmentos removidos somam 18 cm. O corte é hipotenusa de catetos 9 e 9, mede 9√2. Novo perímetro=72−18+9√2=54+9√2.",
      "concept": "Ao recortar um polígono, subtraia bordas removidas e some novas bordas.",
      "trap": "Supor que o perímetro permanece igual ou ignorar o segmento oblíquo.",
      "examTip": "Liste segmentos antes e depois do corte.",
      "newExample": "Quadrado 10 com corte entre pontos médios: perímetro 30+5√2.",
      "challenge": "Quadrado de lado 12 com corte análogo: perímetro?",
      "desafioResposta": "36+6√2 cm.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05",
      "imagens": [
        {
          "src": "assets/questoes-autorais/g05/recorte-quadrado.png",
          "alt": "Quadrado de lado 18 cm, com segmento ligando os pontos médios de dois lados adjacentes e pequeno triângulo de canto destacado.",
          "obrigatoria": false,
          "legenda": "Esquema autoral, sem escala obrigatória."
        }
      ]
    },
    "id": "Q-MAT-19-005-08",
    "optionComments": [
      "Incorreta. 72+9√2 adiciona a borda nova, mas mantém os dois segmentos de 9 cm que foram descartados.",
      "Incorreta. 54 cm corresponde apenas ao contorno antigo remanescente, 72−18; falta a nova borda de comprimento 9√2.",
      "Correta. O contorno original tem 72 cm. Retiram-se dois segmentos de 9 cm e acrescenta-se a hipotenusa de catetos 9 e 9, isto é, 9√2. Resultado: 54+9√2 cm.",
      "Incorreta. 63+9√2 desconta somente um segmento de 9 cm; o corte no canto elimina dois segmentos, totalizando 18 cm."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-001-01",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-001",
      "topic": "Frações equivalentes e simplificação",
      "type": "ce",
      "difficulty": "media",
      "stem": "As frações 12/18 e 2/3 são equivalentes.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: dividir ambos os termos de 12/18 por 6 dá 2/3.",
        "Incorreta: ambas representam o mesmo número racional."
      ],
      "explanation": "Frações equivalentes representam a mesma razão. Dividindo o numerador e o denominador de 12/18 pelo mesmo fator não nulo, 6, obtemos 12 ÷ 6 = 2 e 18 ÷ 6 = 3. Portanto, 12/18 = 2/3 e a afirmação está correta.",
      "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "trap": "Achar que numerador e denominador devem ser iguais aos da outra fração.",
      "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
      "newExample": "9/15 = 3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "challenge": "18/30 é equivalente a 3/5?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-001-01",
    "optionComments": [
      "Correta. Dividindo numerador e denominador de 12/18 por 6, obtém-se 2/3. A divisão por um mesmo fator não nulo preserva o valor racional.",
      "Incorreta. As frações representam o mesmo racional: 12×3=18×2=36, confirmando a equivalência pelo produto cruzado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-001-02-V2",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-001",
      "topic": "Frações equivalentes e simplificação",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é a forma irredutível de 24/36?",
      "options": [
        "2/3",
        "3/4",
        "4/6",
        "3/5"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: MDC(24,36)=12; 24/36 = 2/3.",
        "3/4 não é equivalente a 24/36.",
        "4/6 é equivalente, mas ainda simplificável.",
        "3/5 não é equivalente: 3×36=108, enquanto 5×24=120."
      ],
      "explanation": "Dividir por 12 reduz 24/36 a 2/3; os termos resultantes são coprimos.",
      "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "trap": "Parar a simplificação antes da forma irredutível.",
      "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
      "newExample": "16/28 = 4/7. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "challenge": "Simplifique 45/60.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-MAT-02-001-02"
    },
    "id": "Q-MAT-02-001-02-V2",
    "optionComments": [
      "Correta. MDC(24,36)=12; dividindo os dois termos por 12, resulta 2/3, cujos termos são coprimos.",
      "Incorreta. 3/4 não é equivalente: 3×36=108 e 4×24=96. Os produtos cruzados precisam coincidir.",
      "Incorreta. 4/6 é equivalente a 24/36, mas não é irredutível: ambos os termos ainda são divisíveis por 2, reduzindo-se a 2/3.",
      "Incorreta. 3/5 não é equivalente, pois 3×36=108 e 5×24=120. Ser irredutível não basta: a fração precisa manter o valor original."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-001-03",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-001",
      "topic": "Frações equivalentes e simplificação",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. 14/21; 2. 27/45; 3. 16/40 às formas (a) 2/5, (b) 2/3, (c) 3/5. Qual associação correta?",
      "options": [
        "1-b, 2-c, 3-a",
        "1-c, 2-b, 3-a",
        "1-b, 2-a, 3-c",
        "1-a, 2-c, 3-b"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 14/21=2/3, 27/45=3/5 e 16/40=2/5.",
        "Inverte as simplificações de 14/21 e 27/45.",
        "27/45 não vale 2/5, nem 16/40 vale 3/5.",
        "14/21 não vale 2/5 e 16/40 não vale 2/3."
      ],
      "explanation": "Simplifique as três frações separadamente: 14/21 = 2/3 (divida por 7), que corresponde a b; 27/45 = 3/5 (divida por 9), que corresponde a c; e 16/40 = 2/5 (divida por 8), que corresponde a a. A associação é 1-b, 2-c, 3-a.",
      "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "trap": "Confundir equivalência com mera proximidade dos termos.",
      "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
      "newExample": "21/35=3/5 e 18/30=3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "challenge": "Encontre uma fração com denominador 70 equivalente a 3/5.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-001-03",
    "optionComments": [
      "Correta. 14/21 divide-se por 7 e vale 2/3 (b); 27/45 divide-se por 9 e vale 3/5 (c); 16/40 divide-se por 8 e vale 2/5 (a).",
      "Incorreta. 14/21 vale 2/3, não 3/5; 27/45 vale 3/5, não 2/3. A terceira associação está certa, mas as duas primeiras foram trocadas.",
      "Incorreta. 27/45=3/5, não 2/5, e 16/40=2/5, não 3/5. A primeira associação está correta, porém as outras duas não.",
      "Incorreta. 14/21=2/3, não 2/5, e 16/40=2/5, não 2/3. A associação da segunda fração é a única correta."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-001-04",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-001",
      "topic": "Frações equivalentes e simplificação",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Dois relatórios apresentam taxas 18/30 e 42/70. Qual afirmação está correta?",
      "options": [
        "A primeira taxa é maior.",
        "A segunda taxa é maior.",
        "As taxas são iguais e equivalem a 3/5.",
        "As taxas são iguais e equivalem a 2/3."
      ],
      "answer": 2,
      "optionComments": [
        "18/30 = 3/5, igual à segunda taxa.",
        "42/70 = 3/5, igual à primeira taxa.",
        "Correta: ambas simplificam para 3/5.",
        "Ambas valem 3/5, não 2/3."
      ],
      "explanation": "As duas taxas são frações equivalentes: simplificando 18/30 por 6, obtemos 3/5; simplificando 42/70 por 14, obtemos novamente 3/5. Como representam o mesmo valor, a alternativa correta afirma que as taxas são iguais e equivalem a 3/5.",
      "concept": "a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "trap": "Comparar numeradores sem considerar denominadores.",
      "examTip": "Frações com números grandes costumam ser equivalentes a valores simples; calcule o MDC dos termos ou compare produtos cruzados.",
      "newExample": "24/40 e 30/50 são ambos 3/5. O caso ilustra: a/b = (a×k)/(b×k), para b ≠ 0 e k ≠ 0. Simplificar é dividir ambos os termos por um divisor comum.",
      "challenge": "Qual numerador é necessário para uma fração de denominador 90 equivalente a 3/5?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-001-04",
    "optionComments": [
      "Incorreta. 18/30=3/5 e 42/70=3/5; a primeira taxa não é maior, pois ambas têm valor 0,6.",
      "Incorreta. 42/70=3/5, exatamente o mesmo valor obtido ao simplificar 18/30 por 6. Não existe superioridade da segunda.",
      "Correta. 18/30 reduz-se por 6 a 3/5; 42/70 reduz-se por 14 a 3/5. Ambas expressam 60%.",
      "Incorreta. A igualdade das taxas é verdadeira, mas o valor comum é 3/5=0,6, e não 2/3≈0,667."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-002-02",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-002",
      "topic": "Operações com frações e números mistos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Calcule (3/5) × (10/9).",
      "options": [
        "2/3",
        "3/2",
        "13/14",
        "30/14"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: multiplicando numeradores e denominadores, (3×10)/(5×9)=30/45; a simplificação por 15 fornece 2/3.",
        "É o inverso do resultado correto.",
        "Soma indevida dos numeradores e denominadores.",
        "Denominador incorreto: 5×9=45, não 14."
      ],
      "explanation": "Na multiplicação de frações, multiplicamos numeradores e denominadores: (3/5) × (10/9) = (3×10)/(5×9) = 30/45. Simplificando ambos os termos por 15, obtemos 2/3. Não se deve somar os denominadores.",
      "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
      "trap": "Confundir multiplicação com adição.",
      "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
      "newExample": "(4/7)×(14/3) = 8/3. O caso ilustra: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
      "challenge": "Quanto é (5/6)×(9/10)?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-002-02",
    "optionComments": [
      "Correta. Multiplicam-se os numeradores e denominadores: (3×10)/(5×9)=30/45=2/3, simplificando por 15.",
      "Incorreta. 3/2 é o inverso de 2/3. A multiplicação dada não exige inverter o resultado.",
      "Incorreta. 13/14 soma 3+10 e 5+9; a operação solicitada é multiplicação, não soma de termos.",
      "Incorreta. 30/14 multiplica os numeradores mas soma os denominadores; o denominador deve ser 5×9=45."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-002-04",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-002",
      "topic": "Operações com frações e números mistos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma receita usa 3/4 kg de farinha por lote. Com 4 1/2 kg disponíveis, quantos lotes completos podem ser feitos?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 1,
      "optionComments": [
        "5 lotes consumiriam 15/4 kg, menos que o disponível.",
        "Correta: (9/2) ÷ (3/4) = (9/2)×(4/3) = 6.",
        "7 lotes consumiriam 21/4 kg, mais que 9/2.",
        "8 lotes também excederiam a farinha."
      ],
      "explanation": "4 1/2 = 9/2; dividir pela quantidade por lote resulta em 6. A regra utilizada é: Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Adição/subtração exigem denominador comum; multiplicação usa produtos dos termos; divisão multiplica pelo recíproco do divisor.",
      "trap": "Multiplicar em vez de dividir a quantidade total pela quantidade por lote.",
      "examTip": "Atenção ao sinal de divisão e à conversão de números mistos; nunca some numeradores e denominadores separadamente.",
      "newExample": "Com 3 kg e 1/2 kg por lote, são 6 lotes.",
      "challenge": "Quantos lotes com 3/8 kg cada cabem em 4 1/2 kg?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-002-04",
    "optionComments": [
      "Incorreta. Cinco lotes gastam 15/4=3,75 kg, sobrando 0,75 kg, suficiente para um sexto lote completo.",
      "Correta. 4½=9/2 kg. Dividir por 3/4 kg por lote equivale a multiplicar 9/2 por 4/3, obtendo exatamente 6 lotes.",
      "Incorreta. Sete lotes exigem 21/4=5,25 kg, acima dos 4,5 kg disponíveis.",
      "Incorreta. Oito lotes exigem 8×3/4=6 kg, excedendo o estoque em 1,5 kg."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-003-02",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-003",
      "topic": "Decimais finitos e valor posicional",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "No número 8,274, o algarismo 7 vale ___ e o algarismo 4 vale ___.",
      "options": [
        "0,07 e 0,004",
        "0,7 e 0,04",
        "0,07 e 0,04",
        "0,007 e 0,004"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 7 centésimos e 4 milésimos.",
        "O 7 não está nos décimos e o 4 não está nos centésimos.",
        "O 4 está nos milésimos, não nos centésimos.",
        "O 7 está nos centésimos, não nos milésimos."
      ],
      "explanation": "Em 8,274, 2 são décimos, 7 centésimos e 4 milésimos. A regra utilizada é: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "trap": "Deslocar uma casa decimal no valor posicional.",
      "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
      "newExample": "Em 5,309 o 9 vale 0,009. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "challenge": "Qual o valor posicional do 3 em 5,309?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-003-02",
    "optionComments": [
      "Correta. Em 8,274, a primeira casa decimal é 2 décimos, a segunda 7 centésimos=0,07 e a terceira 4 milésimos=0,004.",
      "Incorreta. 0,7 seria sete décimos, mas 7 está na segunda casa; 0,04 seria quatro centésimos, mas 4 está na terceira.",
      "Incorreta. 0,07 identifica corretamente o 7, mas 0,04 atribui ao 4 a casa dos centésimos em vez da dos milésimos.",
      "Incorreta. 0,007 corresponderia a sete milésimos; o 7 é centesimal. O valor 0,004 do 4 está correto."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-003-03",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-003",
      "topic": "Decimais finitos e valor posicional",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três trechos de cabo medem 12,75 m, 8,90 m e 3,085 m. Qual é o comprimento total, em metros?",
      "options": [
        "24,735",
        "24,725",
        "24,645",
        "23,735"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 12,750+8,900+3,085=24,735.",
        "Erra a casa dos centésimos da terceira parcela.",
        "Ignora parte dos centésimos de uma parcela.",
        "Subtrai uma unidade do resultado correto."
      ],
      "explanation": "Padronize três casas decimais: 12,750 + 8,900 + 3,085 = 24,735.",
      "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "trap": "Desalinhar vírgulas ou descartar milésimos indevidamente.",
      "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
      "newExample": "0,125+0,875 = 1. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "challenge": "Se o terceiro preço fosse R$ 3,08, qual seria o total?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-003-03",
    "optionComments": [
      "Correta. Alinhando as vírgulas: 12,750+8,900+3,085=24,735 m; os zeros à direita não alteram o valor.",
      "Incorreta. 24,725 é 0,010 m inferior à soma correta de 24,735; a posição dos centésimos deve ser mantida na adição.",
      "Incorreta. 24,645 é 0,090 m abaixo do resultado. A soma das duas primeiras parcelas é 21,650, à qual se acrescentam 3,085.",
      "Incorreta. 23,735 perde uma unidade inteira: 12,750+8,900=21,650 e, somando 3,085, chega-se a 24,735."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-003-04",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-003",
      "topic": "Decimais finitos e valor posicional",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 0,09 < 0,1. II. 2,04 = 2,4. III. 3,125 = 3125/1000. Qual sequência correta?",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "F, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 0,09 < 0,10; 2,04 difere de 2,40; 3,125 = 3125/1000.",
        "II é falsa, pois 2,04 ≠ 2,4.",
        "I é verdadeira, portanto esta opção não serve.",
        "I é verdadeira e II é falsa."
      ],
      "explanation": "Compare 0,09 com 0,10; zeros internos influenciam o valor; três casas equivalem a denominador mil.",
      "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "trap": "Tratar zeros internos como zeros finais.",
      "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
      "newExample": "1,02 < 1,2, mas 1,200 = 1,2. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "challenge": "Se II fosse 2,40 = 2,4, como ficaria a sequência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-003-04",
    "optionComments": [
      "Correta. I: 0,09=9/100 e 0,1=10/100, logo verdadeira; II: 2,04≠2,40, falsa; III: 3,125=3125/1000, verdadeira. V,F,V.",
      "Incorreta. II é falsa porque 2,04 representa 204 centésimos, enquanto 2,4 representa 240 centésimos; III é verdadeira pela casa dos milésimos.",
      "Incorreta. I é verdadeira: nove centésimos são menores que dez centésimos. II é falsa e III verdadeira.",
      "Incorreta. I é verdadeira e II falsa: 0,09<0,10 e 2,04 não equivale a 2,40. A terceira posição está correta."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-004-01",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-004",
      "topic": "Conversão entre fração, decimal e dízima",
      "type": "ce",
      "difficulty": "media",
      "stem": "O decimal 0,777... (algarismo 7 repetido indefinidamente) representa um número racional.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a dízima 0,777... vale 7/9.",
        "Incorreta: periodicidade permite uma fração geratriz."
      ],
      "explanation": "Uma dízima periódica é racional porque admite representação fracionária. Seja x = 0,777...; multiplicando por 10, temos 10x = 7,777.... Subtraindo as igualdades, 9x = 7; logo, x = 7/9. Por isso, a afirmação é verdadeira.",
      "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "trap": "Achar que todo decimal infinito é irracional.",
      "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
      "newExample": "0,222... = 2/9. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "challenge": "Qual a fração geratriz de 0,888...?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-004-01",
    "optionComments": [
      "Correta. Se x=0,777…, então 10x=7,777… e 9x=7. Logo x=7/9, quociente de inteiros com denominador não nulo, portanto racional.",
      "Incorreta. A afirmação não é falsa: toda dízima periódica admite fração geratriz; 0,777…=7/9 não é irracional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-004-02",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-004",
      "topic": "Conversão entre fração, decimal e dízima",
      "type": "classica",
      "difficulty": "media",
      "stem": "Escreva 0,125 como fração irredutível.",
      "options": [
        "1/8",
        "1/4",
        "5/8",
        "1/125"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 125/1000, simplificando por 125, dá 1/8.",
        "1/4 = 0,25, dobro de 0,125.",
        "Incorreta: 5/8=0,625, valor cinco vezes maior que 0,125. A forma irredutível de 125/1000 é 1/8.",
        "1/125 = 0,008, valor diferente."
      ],
      "explanation": "Três casas decimais indicam denominador 1000, e o MDC com 125 é 125.",
      "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "trap": "Usar denominador 100 ou inverter termos.",
      "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
      "newExample": "0,0625 = 1/16. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "challenge": "Converta 0,875 para fração.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-004-02",
    "optionComments": [
      "Correta. 0,125=125/1000; dividindo os termos pelo MDC 125, chega-se a 1/8, já irredutível.",
      "Incorreta. 1/4=0,25, o dobro de 0,125. Não mantém o valor do decimal original.",
      "Incorreta. 5/8=0,625, cinco vezes o valor de 0,125; a simplificação de 125/1000 exige dividir ambos os termos por 125.",
      "Incorreta. 1/125=0,008, diferente de 0,125. Inverter o número 125 não é o procedimento para converter três casas decimais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT069_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut069(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-069 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-069 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-069 contém IDs órfãos');return result;}
